"use client";

import {
  BookOpenIcon,
  CloudArrowUpIcon,
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  TreeStructureIcon,
  UsersThreeIcon,
  type Icon,
} from "@phosphor-icons/react";

import { HoverLift, MotionItem, Stagger } from "../motion";
import { SectionHeader } from "../section-header";

const sectionTitle = "Everything you need to preserve your legacy";
const sectionDescription =
  "From building your first tree to uncovering deep family connections, Kinora gives you the tools to document and share your heritage.";

const features: {
  icon: Icon;
  title: string;
  description: string;
}[] = [
  {
    icon: TreeStructureIcon,
    title: "Visual tree builder",
    description:
      "Build beautiful, interactive family trees with drag-and-drop simplicity. See your lineage come to life.",
  },
  {
    icon: UsersThreeIcon,
    title: "Unlimited family members",
    description:
      "Add parents, siblings, spouses, children, and extended relatives. No limits on how large your tree can grow.",
  },
  {
    icon: BookOpenIcon,
    title: "Family stories & memories",
    description:
      "Attach photos, documents, and written stories to any family member. Preserve the moments that matter.",
  },
  {
    icon: MagnifyingGlassIcon,
    title: "Smart search & discovery",
    description:
      "Quickly find relatives, trace lineage paths, and discover connections you never knew existed.",
  },
  {
    icon: CloudArrowUpIcon,
    title: "Cloud sync & sharing",
    description:
      "Your family tree is safely stored in the cloud. Invite relatives to collaborate and contribute.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Privacy & security",
    description:
      "Your family data is private by default. Granular sharing controls let you decide who sees what.",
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
