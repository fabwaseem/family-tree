"use client";

import { QuotesIcon } from "@phosphor-icons/react";

import { HoverLift, MotionItem, Stagger } from "../motion";
import { SectionHeader } from "../section-header";

const sectionTitle = "Built by developers, for developers";
const sectionDescription =
  "See what builders are saying about shipping with LaunchKit.";

const testimonials = [
  {
    quote:
      "I went from idea to deployed SaaS in a weekend. Auth, dashboard, landing page — all done. I just added my business logic.",
    author: "Sarah Chen",
    role: "Indie hacker",
    company: "Nexus Labs",
  },
  {
    quote:
      "The best Next.js starter I've used. TypeScript strict mode, Prisma, shadcn — the stack is exactly what I'd pick myself.",
    author: "Marcus Webb",
    role: "Senior Frontend Engineer",
    company: "Flowstack",
  },
  {
    quote:
      "Saved me weeks of setup. ESLint, Prettier, Husky, commitlint, CI — all the boring-but-critical stuff is already there.",
    author: "Elena Rodriguez",
    role: "Fullstack Developer",
    company: "Vaultify",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Testimonials"
          title={sectionTitle}
          description={sectionDescription}
        />

        <Stagger className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-14 md:mt-16 md:grid md:snap-none md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden">
          {testimonials.map((item) => (
            <MotionItem
              key={item.author}
              className="w-[min(85vw,20rem)] shrink-0 snap-center md:w-auto"
            >
              <HoverLift>
                <blockquote className="flex h-full min-h-[16rem] flex-col rounded-xl border border-border bg-card p-5 sm:min-h-0 sm:rounded-2xl sm:p-6">
                  <QuotesIcon
                    className="size-7 text-primary/40 sm:size-8"
                    weight="fill"
                  />
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground sm:mt-4">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-5 border-t border-border pt-5 sm:mt-6 sm:pt-6">
                    <cite className="not-italic">
                      <span className="font-medium text-foreground">{item.author}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground sm:text-sm">
                        {item.role}, {item.company}
                      </span>
                    </cite>
                  </footer>
                </blockquote>
              </HoverLift>
            </MotionItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
