"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/lib/seo/faq";
import { FadeInUp } from "../motion";
import { SectionHeader } from "../section-header";

const sectionTitle = "Frequently asked questions";
const sectionDescription = "Can't find what you're looking for? Reach out to our team.";

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 py-16 sm:scroll-mt-24 sm:py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title={sectionTitle}
          description={sectionDescription}
        />

        <FadeInUp className="mt-8 sm:mt-12">
          <Accordion className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={item.question} value={String(index)}>
                <AccordionTrigger className="py-4 text-left text-sm sm:text-base">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeInUp>
      </div>
    </section>
  );
}
