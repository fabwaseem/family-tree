"use client";

import { ErrorFallback } from "@/components/errors/error-fallback";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body className="min-h-svh bg-background font-sans antialiased">
        <ErrorFallback error={error} reset={reset} />
      </body>
    </html>
  );
}
