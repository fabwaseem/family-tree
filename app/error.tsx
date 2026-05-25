"use client";

import { ErrorFallback } from "@/components/errors/error-fallback";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function RootError({ error, reset }: ErrorProps) {
  return <ErrorFallback error={error} reset={reset} />;
}
