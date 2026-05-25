"use client";

import {
  ChartLineUpIcon,
  CloudArrowUpIcon,
  GearSixIcon,
  LightningIcon,
  ShieldCheckIcon,
  UsersThreeIcon,
  type Icon,
} from "@phosphor-icons/react";

import { HoverLift, MotionItem, Stagger } from "../motion";
import { SectionHeader } from "../section-header";

const sectionTitle = "Everything you need, out of the box";
const sectionDescription =
  "Stop wiring boilerplate. Start with a production-ready foundation and focus on what makes your product unique.";

const features: {
  icon: Icon;
  title: string;
  description: string;
}[] = [
  {
    icon: ShieldCheckIcon,
    title: "Authentication",
    description:
      "Better Auth with email/password, Google OAuth, rate limiting, and session management — ready to go.",
  },
  {
    icon: ChartLineUpIcon,
    title: "Dashboard & analytics",
    description:
      "Commerce dashboard with sidebar navigation, data tables, charts, and stat cards.",
  },
  {
    icon: LightningIcon,
    title: "Next.js 16 App Router",
    description:
      "Server components, Turbopack, route protection via proxy, error boundaries at every level.",
  },
  {
    icon: UsersThreeIcon,
    title: "Landing page",
    description:
      "8 beautifully crafted sections with Framer Motion animations, dark mode, and mobile-first design.",
  },
  {
    icon: CloudArrowUpIcon,
    title: "Database & ORM",
    description:
      "Prisma ORM with PostgreSQL, migrations, seed script, and type-safe queries.",
  },
  {
    icon: GearSixIcon,
    title: "DX tooling",
    description:
      "ESLint, Prettier, Husky, commitlint, Knip, Playwright e2e tests, and GitHub Actions CI.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-20 py-16 sm:scroll-mt-24 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Features"
          title={sectionTitle}
          description={sectionDescription}
        />

        <Stagger className="mt-10 grid auto-rows-fr gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 md:mt-16 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <MotionItem key={feature.title} className="h-full">
                <HoverLift className="h-full">
                  <article className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/30 hover:bg-card/80 sm:rounded-2xl sm:p-6">
                    <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:mb-4 sm:size-11">
                      <Icon className="size-5" weight="duotone" />
                    </div>
                    <h3 className="font-heading text-base font-medium text-foreground sm:text-lg">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground sm:mt-2">
                      {feature.description}
                    </p>
                  </article>
                </HoverLift>
              </MotionItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
