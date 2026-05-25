"use client";

import { CtaSection } from "@/components/landing/sections/cta";
import { FaqSection } from "@/components/landing/sections/faq";
import { FeaturesSection } from "@/components/landing/sections/features";
import { HowItWorksSection } from "@/components/landing/sections/how-it-works";
import { LogosSection } from "@/components/landing/sections/logos";
import { PricingSection } from "@/components/landing/sections/pricing";
import { TestimonialsSection } from "@/components/landing/sections/testimonials";

export function LandingBelowFold() {
  return (
    <>
      <LogosSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
