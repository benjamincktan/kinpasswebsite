"use client";

import { useStaggerReveal } from "@/hooks/use-stagger-reveal";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { CategoriesTitle, CategoriesGrid } from "./categories-content";

export function CategoriesSection() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useStaggerReveal<HTMLDivElement>({
    stagger: 0.08,
    y: 30,
    scale: 0.95,
  });

  return (
    <SectionWrapper id="categories">
      <div ref={titleRef}>
        <CategoriesTitle />
      </div>

      <div
        ref={gridRef}
        className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
      >
        <CategoriesGrid />
      </div>
    </SectionWrapper>
  );
}
