"use client";

import { useStaggerReveal } from "@/hooks/use-stagger-reveal";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { PlansTitle, PlansGrid, PlansFooter } from "./plans-content";

export function PlansSection() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useStaggerReveal<HTMLDivElement>({ stagger: 0.15, y: 40 });

  return (
    <SectionWrapper id="plans">
      <div ref={titleRef}>
        <PlansTitle />
      </div>

      <div
        ref={gridRef}
        className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <PlansGrid />
      </div>

      <PlansFooter />
    </SectionWrapper>
  );
}
