"use client";

import { ErrorFallback } from "@/components/errors/error-fallback";

type DashboardErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function DashboardError({ error, reset }: DashboardErrorProps) {
  return (
    <ErrorFallback
      error={error}
      reset={reset}
      title="Dashboard error"
      description="We could not load this dashboard view. Try again or return home."
    />
  );
}
