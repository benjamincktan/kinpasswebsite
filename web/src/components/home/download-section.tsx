"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { DownloadText, DownloadImage } from "./download-content";

export function DownloadSection() {
  const contentRef = useScrollReveal<HTMLDivElement>();
  const imageRef = useScrollReveal<HTMLDivElement>({ direction: "right", delay: 0.2 });

  return (
    <SectionWrapper id="download" className="bg-gray-50/80">
      <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
        <div ref={contentRef} className="flex-1 text-center lg:text-left">
          <DownloadText />
        </div>

        <div ref={imageRef} className="flex-1">
          <DownloadImage />
        </div>
      </div>
    </SectionWrapper>
  );
}
