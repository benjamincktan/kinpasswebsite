"use client";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useStaggerReveal } from "@/hooks/use-stagger-reveal";
import { PartnerFaqContent } from "./partner-faq-content";

export function PartnerFaqSection() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useStaggerReveal<HTMLDivElement>({
    stagger: 0.1,
    y: 30,
  });

  return (
    <SectionWrapper id="faq" className="bg-gray-50/80">
      <div ref={titleRef}>
        <div ref={gridRef}>
          <PartnerFaqContent />
        </div>
      </div>
    </SectionWrapper>
  );
}
