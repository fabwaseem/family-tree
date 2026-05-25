"use client";

import Link from "next/link";
import { ArrowRightIcon, GithubLogoIcon } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FadeInUp, MotionItem, Stagger } from "../motion";

const brandName = "LaunchKit";
const repoUrl = "https://github.com/fabwaseem/nextjs-saas-starter";

const hero = {
  badge: "Free & open source",
  title: "The Next.js starter to",
  titleHighlight: "ship your SaaS faster",
  description:
    "An open-source, production-ready Next.js starter with auth, dashboard, landing page, Prisma, and all the tooling you need — so you can focus on building your product.",
  primaryCta: { label: "Get started", href: "/register" },
  secondaryCta: { label: "Star on GitHub", href: repoUrl },
  stats: [
    { value: "Next.js", label: "App Router" },
    { value: "100%", label: "TypeScript" },
    { value: "MIT", label: "License" },
  ],
};

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-20 md:pt-36 md:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 landing-hero-glow"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 landing-grid-pattern opacity-40"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Stagger className="flex flex-col items-center text-center">
          <MotionItem>
            <Badge variant="secondary" className="mb-4 px-3 py-1 sm:mb-6">
              {hero.badge}
            </Badge>
          </MotionItem>

          <MotionItem>
            <h1 className="max-w-4xl text-balance font-heading text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
              {hero.title} <span className="text-primary">{hero.titleHighlight}</span>
            </h1>
          </MotionItem>

          <MotionItem>
            <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              {hero.description}
            </p>
          </MotionItem>

          <MotionItem className="w-full max-w-md sm:max-w-none">
            <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
              <Button
                size="lg"
                className="h-11 w-full sm:w-auto"
                nativeButton={false}
                render={<Link href={hero.primaryCta.href} />}
              >
                {hero.primaryCta.label}
                <ArrowRightIcon className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 w-full sm:w-auto"
                nativeButton={false}
                render={
                  <a
                    href={hero.secondaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <GithubLogoIcon className="size-5 shrink-0" weight="fill" />
                {hero.secondaryCta.label}
              </Button>
            </div>
          </MotionItem>

          <MotionItem className="flex w-full justify-center">
            <dl className="mx-auto mt-10 grid w-full max-w-xl grid-cols-3 gap-3 border-t border-border pt-8 sm:mt-16 sm:gap-6 sm:pt-10">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="min-w-0 text-center">
                  <dt className="font-heading text-xl font-semibold text-foreground sm:text-2xl md:text-3xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-0.5 text-[0.6875rem] leading-snug text-muted-foreground sm:mt-1 sm:text-sm">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </MotionItem>
        </Stagger>

        <FadeInUp delay={0.2} className="mt-10 sm:mt-16 md:mt-20">
          <motion.div
            className="relative mx-auto max-w-4xl overflow-hidden rounded-xl border border-border bg-card shadow-xl ring-1 ring-foreground/5 sm:rounded-2xl sm:shadow-2xl"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="flex items-center gap-1.5 border-b border-border bg-muted/50 px-3 py-2.5 sm:gap-2 sm:px-4 sm:py-3">
              <span className="size-2.5 rounded-full bg-destructive/60 sm:size-3" />
              <span className="size-2.5 rounded-full bg-chart-4/60 sm:size-3" />
              <span className="size-2.5 rounded-full bg-primary/60 sm:size-3" />
              <span className="ml-1 truncate text-[0.625rem] text-muted-foreground sm:ml-2 sm:text-xs">
                dashboard — {brandName.toLowerCase()}.app
              </span>
            </div>
            <div className="grid gap-3 p-4 sm:grid-cols-3 sm:gap-4 sm:p-6 md:p-8">
              <div className="rounded-lg bg-muted/60 p-3 sm:col-span-2 sm:rounded-xl sm:p-4">
                <div className="mb-2 h-2 w-20 rounded-full bg-muted-foreground/20 sm:mb-3 sm:w-24" />
                <div className="flex h-24 items-end gap-1.5 sm:h-32 sm:gap-2">
                  {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-md bg-primary/80"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
              <div className="hidden space-y-2 sm:block sm:space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-border bg-background p-3"
                  >
                    <div className="mb-2 h-2 w-16 rounded-full bg-muted-foreground/20" />
                    <div className="h-2 w-full rounded-full bg-muted" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </FadeInUp>
      </div>
    </section>
  );
}
