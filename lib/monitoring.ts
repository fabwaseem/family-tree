import { logger } from "@/lib/logger";

/**
 * Capture an exception for error tracking.
 *
 * In development this logs to console. In production, replace the body
 * with your error tracking service (Sentry, Axiom, Highlight, etc.):
 *
 * ```ts
 * Sentry.captureException(error, { extra: context });
 * ```
 */
export function captureException(error: unknown, context?: Record<string, unknown>) {
  const message = error instanceof Error ? error.message : String(error);
  const stack = error instanceof Error ? error.stack : undefined;

  logger.error(message, {
    ...context,
    ...(stack ? { stack } : {}),
  });

  // TODO: Wire your error tracking service here.
  // e.g. Sentry.captureException(error, { extra: context });
}
