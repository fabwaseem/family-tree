"use client";

import Link from "next/link";
import { CheckIcon } from "@phosphor-icons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { HoverLift, MotionItem, Stagger } from "../motion";
import { SectionHeader } from "../section-header";

const sectionTitle = "Free and open source";
const sectionDescription =
  "LaunchKit is MIT licensed. Use it for personal projects, startups, or enterprise apps.";

const repoUrl = "https://github.com/fabwaseem/nextjs-saas-starter";

const plans = [
  {
    name: "Starter",
    description: "Everything you need to launch your SaaS.",
    price: "Free",
    period: "",
    features: [
      "Next.js 16 App Router",
      "Auth (email + Google OAuth)",
      "Dashboard with charts & tables",
      "Landing page (8 sections)",
      "Prisma + PostgreSQL",
      "SEO, dark mode, a11y",
    ],
    cta: { label: "Clone the repo", href: repoUrl },
  },
  {
    name: "Pro template",
    description: "Premium features for serious products.",
    price: "Soon",
    period: "",
    highlighted: true,
    features: [
      "Everything in Starter",
      "Multi-tenancy & teams",
      "Stripe billing integration",
      "Email templates (Resend)",
      "Admin panel",
      "Priority support",
    ],
    cta: { label: "Join waitlist", href: "#" },
  },
  {
    name: "Custom",
    description: "Need something tailored to your stack?",
    price: "Let's talk",
    period: "",
    features: [
      "Custom integrations",
      "White-label setup",
      "Architecture review",
      "Dedicated support",
      "Training & onboarding",
      "SLA guarantee",
    ],
    cta: { label: "Get in touch", href: "#" },
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-y border-border bg-muted/20 py-16 sm:scroll-mt-24 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Pricing"
          title={sectionTitle}
          description={sectionDescription}
        />

        <Stagger className="mt-10 flex flex-col gap-4 sm:mt-14 sm:gap-6 md:mt-16 lg:grid lg:grid-cols-3">
          {plans.map((plan) => (
            <MotionItem
              key={plan.name}
              className={cn(plan.highlighted && "order-first lg:order-none")}
            >
              <HoverLift>
                <article
                  className={cn(
                    "relative flex h-full flex-col rounded-xl border bg-card p-5 sm:rounded-2xl sm:p-6 md:p-8",
                    plan.highlighted
                      ? "border-primary shadow-lg ring-2 ring-primary/20"
                      : "border-border",
                  )}
                >
                  {plan.highlighted ? (
                    <Badge className="absolute -top-2.5 left-4 sm:-top-3 sm:left-6">
                      Most popular
                    </Badge>
                  ) : null}
                  <div>
                    <h3 className="font-heading text-lg font-medium text-foreground sm:text-xl">
                      {plan.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground sm:mt-2">
                      {plan.description}
                    </p>
                    <p className="mt-4 flex items-baseline gap-1 sm:mt-6">
                      <span className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
                        {plan.price}
                      </span>
                      {plan.period ? (
                        <span className="text-sm text-muted-foreground sm:text-base">
                          {plan.period}
                        </span>
                      ) : null}
                    </p>
                  </div>
                  <ul className="mt-6 flex-1 space-y-2.5 sm:mt-8 sm:space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <CheckIcon
                          className="mt-0.5 size-4 shrink-0 text-primary"
                          weight="bold"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="mt-6 h-11 w-full sm:mt-8"
                    variant={plan.highlighted ? "default" : "outline"}
                    size="lg"
                    nativeButton={false}
                    render={
                      plan.cta.href.startsWith("http") ? (
                        <a
                          href={plan.cta.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      ) : (
                        <Link href={plan.cta.href} />
                      )
                    }
                  >
                    {plan.cta.label}
                  </Button>
                </article>
              </HoverLift>
            </MotionItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
