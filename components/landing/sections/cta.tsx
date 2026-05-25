"use client";

import Link from "next/link";
import { ArrowRightIcon, TreeStructureIcon } from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import { FadeInUp } from "../motion";

const title = "Every family has a story worth preserving.";
const description =
  "Start building your family tree today — it's free, easy, and your future generations will thank you.";
const primaryCta = { label: "Start your tree", href: "/register" };
const secondaryCta = { label: "See how it works", href: "#how-it-works" };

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
                  render={<Link href={secondaryCta.href} />}
                >
                  <TreeStructureIcon className="size-5 shrink-0" weight="duotone" />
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
