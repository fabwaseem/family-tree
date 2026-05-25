import type { ReactNode } from "react";
import Link from "next/link";

import { AuthBrand } from "@/components/auth/auth-brand";
import { ModeToggle } from "@/components/common/theme-toggle";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";

type AuthShellProps = {
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthShell({ title, description, children, footer }: AuthShellProps) {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center bg-background px-4 py-10 sm:px-6">
      <div className="absolute top-4 right-4 z-10 sm:top-6 sm:right-6">
        <ModeToggle />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 landing-hero-glow"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 landing-grid-pattern opacity-30"
      />

      <div className="relative z-10 w-full max-w-md">
        <Card className="border-border/80 bg-card/95 shadow-xl ring-1 ring-foreground/5 backdrop-blur-sm">
          <CardHeader className="space-y-4 p-6 pb-0 text-center sm:p-8 sm:pb-0">
            <AuthBrand />
            <div className="space-y-1.5">
              <h1 className="font-heading text-2xl font-semibold">{title}</h1>
              <CardDescription className="text-sm text-muted-foreground">
                {description}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-6 sm:p-8">{children}</CardContent>
          {footer ? (
            <div className="border-t border-border px-6 py-4 text-center text-sm text-muted-foreground sm:px-8">
              {footer}
            </div>
          ) : null}
        </Card>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Link
            href="/"
            className="font-medium text-foreground transition-colors hover:text-primary"
          >
            ← Back to home
          </Link>
        </p>
      </div>
    </section>
  );
}
