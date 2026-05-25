"use client";

import Link from "next/link";
import { ArrowRightIcon, GithubLogoIcon } from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import { FadeInUp } from "../motion";

const repoUrl = "https://github.com/fabwaseem/nextjs-saas-starter";

const title = "Stop building boilerplate. Start building your product.";
const description =
  "Clone the repo, customize, and deploy. LaunchKit is free, open source, and MIT licensed.";
const primaryCta = { label: "Get started", href: "/register" };
const secondaryCta = { label: "Star on GitHub", href: repoUrl };

export function CtaSection() {
  return (
    <section className="py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card px-4 py-12 text-center landing-cta-glow sm:rounded-3xl sm:px-8 sm:py-16 md:px-12 md:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 landing-grid-pattern opacity-30"
            />
            <div className="relative">
              <h2 className="text-balance font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl md:text-4xl">
                {title}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-pretty text-sm text-muted-foreground sm:mt-4 sm:text-base md:text-lg">
                {description}
              </p>
              <div className="mx-auto mt-8 flex w-full max-w-sm flex-col gap-3 sm:mt-10 sm:max-w-none sm:w-auto sm:flex-row sm:justify-center">
                <Button
                  size="lg"
                  className="h-11 w-full sm:w-auto"
                  nativeButton={false}
                  render={<Link href={primaryCta.href} />}
                >
                  {primaryCta.label}
                  <ArrowRightIcon className="size-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 w-full sm:w-auto"
                  nativeButton={false}
                  render={
                    <a
                      href={secondaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  <GithubLogoIcon className="size-5 shrink-0" weight="fill" />
                  {secondaryCta.label}
                </Button>
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
