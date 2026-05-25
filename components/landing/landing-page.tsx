import dynamic from "next/dynamic";

import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { SectionSkeleton } from "@/components/landing/section-skeleton";
import { HeroSection } from "@/components/landing/sections/hero";

const LandingBelowFold = dynamic(
  () =>
    import("@/components/landing/landing-below-fold").then(
      (module) => module.LandingBelowFold,
    ),
  {
    loading: () => <SectionSkeleton />,
  },
);

export function LandingPage() {
  return (
    <div className="flex min-h-full flex-col">
      <LandingNavbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <LandingBelowFold />
      </main>
      <LandingFooter />
    </div>
  );
}
