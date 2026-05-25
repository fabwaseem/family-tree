"use client";

import { FadeIn } from "../motion";

const logos = ["Next.js", "React", "TypeScript", "Prisma", "Tailwind CSS", "shadcn/ui"];

export function LogosSection() {
  return (
    <section className="border-y border-border bg-muted/30 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="mb-6 text-center text-xs font-medium text-muted-foreground sm:mb-8 sm:text-sm">
            Built with the best tools in the ecosystem
          </p>
          <ul className="grid grid-cols-2 place-items-center gap-x-6 gap-y-5 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-10 sm:gap-y-6">
            {logos.map((name) => (
              <li
                key={name}
                className="font-heading text-base font-semibold tracking-tight text-muted-foreground/70 transition-colors hover:text-muted-foreground sm:text-lg"
              >
                {name}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
