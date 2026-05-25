"use client";

import { FadeInUp, MotionItem, Stagger } from "../motion";
import { SectionHeader } from "../section-header";

const sectionTitle = "Up and running in minutes";
const sectionDescription = "Three steps from clone to production.";

const steps = [
  {
    step: "01",
    title: "Clone & install",
    description:
      "Fork the repo, run npm install, and copy the .env.example. Your dev server is ready in seconds.",
  },
  {
    step: "02",
    title: "Customize & build",
    description:
      "Swap the landing copy, add your Prisma models, wire up your business logic. Everything is yours to own.",
  },
  {
    step: "03",
    title: "Deploy & ship",
    description:
      "Push to Vercel, Docker, or any Node.js host. CI, migrations, and health checks are already configured.",
  },
];

function StepBadge({ step }: { step: string }) {
  return (
    <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-background font-heading text-base font-semibold text-primary shadow-sm sm:size-14 sm:rounded-2xl sm:text-lg">
      {step}
    </span>
  );
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-y border-border bg-muted/20 py-16 sm:scroll-mt-24 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How it works"
          title={sectionTitle}
          description={sectionDescription}
        />

        {/* Mobile: vertical timeline */}
        <Stagger className="mt-10 space-y-0 sm:mt-14 md:hidden">
          {steps.map((step, index) => (
            <MotionItem key={step.step}>
              <FadeInUp delay={index * 0.05}>
                <article className="relative flex gap-4">
                  <div className="flex flex-col items-center">
                    <StepBadge step={step.step} />
                    {index < steps.length - 1 ? (
                      <span aria-hidden className="my-1 w-px flex-1 bg-border" />
                    ) : null}
                  </div>
                  <div className="min-w-0 pb-8 text-left">
                    <h3 className="font-heading text-lg font-medium text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </article>
              </FadeInUp>
            </MotionItem>
          ))}
        </Stagger>

        {/* Desktop: connector runs through badge centers (top-7 = half of size-14) */}
        <Stagger className="relative mt-10 hidden sm:mt-14 md:mt-16 md:grid md:grid-cols-3 md:gap-8">
          <div
            aria-hidden
            className="pointer-events-none absolute top-7 right-1/6 left-1/6 hidden h-px bg-border md:block"
          />
          {steps.map((step, index) => (
            <MotionItem key={step.step}>
              <FadeInUp delay={index * 0.05}>
                <article className="relative flex flex-col">
                  <div className="flex justify-center">
                    <StepBadge step={step.step} />
                  </div>
                  <div className="mt-6 text-center md:text-left">
                    <h3 className="font-heading text-xl font-medium text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </article>
              </FadeInUp>
            </MotionItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
