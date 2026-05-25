"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowCounterClockwiseIcon, HouseIcon } from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";

type ErrorFallbackProps = {
  title?: string;
  description?: string;
  error?: Error & { digest?: string };
  reset?: () => void;
  showHome?: boolean;
};

export function ErrorFallback({
  title = "Something went wrong",
  description = "An unexpected error occurred. You can try again or return home.",
  error,
  reset,
  showHome = true,
}: ErrorFallbackProps) {
  useEffect(() => {
    if (error) {
      import("@/lib/monitoring").then(({ captureException }) =>
        captureException(error, { digest: error.digest }),
      );
    }
  }, [error]);
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="max-w-md text-sm text-muted-foreground">{description}</p>
        {error?.digest ? (
          <p className="text-xs text-muted-foreground">Error ID: {error.digest}</p>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {reset ? (
          <Button type="button" onClick={reset}>
            <ArrowCounterClockwiseIcon className="size-4" data-icon="inline-start" />
            Try again
          </Button>
        ) : null}
        {showHome ? (
          <Button variant="outline" render={<Link href="/" />}>
            <HouseIcon className="size-4" data-icon="inline-start" />
            Back to home
          </Button>
        ) : null}
      </div>
    </div>
  );
}
