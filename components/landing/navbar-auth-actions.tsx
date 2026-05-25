"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navActionClass = "h-9 shrink-0";

type NavbarAuthActionsProps = {
  className?: string;
  onNavigate?: () => void;
  layout?: "row" | "stack";
};

export function NavbarAuthActions({
  className,
  onNavigate,
  layout = "row",
}: NavbarAuthActionsProps) {
  const isStack = layout === "stack";

  return (
    <div
      className={cn("flex items-center gap-2", isStack && "w-full flex-col", className)}
    >
      <Button
        variant="outline"
        nativeButton={false}
        render={<Link href="/login" onClick={onNavigate} />}
        className={cn(navActionClass, isStack && "w-full")}
      >
        Log in
      </Button>
      <Button
        nativeButton={false}
        render={<Link href="/register" onClick={onNavigate} />}
        className={cn(navActionClass, isStack && "w-full")}
      >
        Get started
      </Button>
    </div>
  );
}
