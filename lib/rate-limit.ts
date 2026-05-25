import { NextResponse } from "next/server";

type RateLimitConfig = {
  /** Maximum requests allowed within the window. */
  max: number;
  /** Time window in seconds. */
  window: number;
};

type RateLimitEntry = {
  count: number;
  expiresAt: number;
};

const store = new Map<string, RateLimitEntry>();

function cleanup() {
  const now = Date.now();
  for (const [key, entry] of store) {
    if (entry.expiresAt <= now) store.delete(key);
  }
}

let cleanupInterval: ReturnType<typeof setInterval> | null = null;
function ensureCleanup() {
  if (!cleanupInterval) {
    cleanupInterval = setInterval(cleanup, 60_000);
    if (typeof cleanupInterval === "object" && "unref" in cleanupInterval) {
      cleanupInterval.unref();
    }
  }
}

/**
 * Simple in-memory rate limiter for API routes.
 *
 * Returns `null` if the request is allowed, or a 429 `NextResponse` if
 * the limit is exceeded.
 *
 * Usage in a route handler:
 * ```ts
 * import { rateLimit } from "@/lib/rate-limit";
 *
 * export async function POST(request: Request) {
 *   const blocked = rateLimit("my-endpoint", request, { max: 10, window: 60 });
 *   if (blocked) return blocked;
 *   // handle request...
 * }
 * ```
 *
 * For production with multiple instances, replace the in-memory `store`
 * with Redis (e.g. `@upstash/ratelimit`).
 */
export function rateLimit(
  prefix: string,
  request: Request,
  config: RateLimitConfig,
): NextResponse | null {
  ensureCleanup();

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const key = `${prefix}:${ip}`;
  const now = Date.now();

  const existing = store.get(key);

  if (!existing || existing.expiresAt <= now) {
    store.set(key, { count: 1, expiresAt: now + config.window * 1000 });
    return null;
  }

  existing.count++;

  if (existing.count > config.max) {
    const retryAfter = Math.ceil((existing.expiresAt - now) / 1000);
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfter),
          "X-RateLimit-Limit": String(config.max),
          "X-RateLimit-Remaining": "0",
        },
      },
    );
  }

  return null;
}
