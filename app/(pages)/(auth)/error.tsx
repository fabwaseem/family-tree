"use client";

import { ErrorFallback } from "@/components/errors/error-fallback";

type AuthErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AuthError({ error, reset }: AuthErrorProps) {
  return (
    <ErrorFallback
      error={error}
      reset={reset}
      title="Authentication error"
      description="Something went wrong while loading this page. Please try again."
    />
  );
}
