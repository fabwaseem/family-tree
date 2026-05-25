"use client";

import Link from "next/link";
import { HouseIcon, SquaresFourIcon } from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";

type NotFoundContentProps = {
  title?: string;
  description?: string;
};

export function NotFoundContent({
  title = "Page not found",
  description = "The page you are looking for does not exist or may have been moved.",
}: NotFoundContentProps) {
  const { data: session } = useSession();

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-muted-foreground">404</p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="max-w-md text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button nativeButton={false} render={<Link href="/" />}>
          <HouseIcon className="size-4" data-icon="inline-start" />
          Home
        </Button>
        {session?.user ? (
          <Button
            nativeButton={false}
            variant="outline"
            render={<Link href="/dashboard" />}
          >
            <SquaresFourIcon className="size-4" data-icon="inline-start" />
            Dashboard
          </Button>
        ) : null}
      </div>
    </div>
  );
}
