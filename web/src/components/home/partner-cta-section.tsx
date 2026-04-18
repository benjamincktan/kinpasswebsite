"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { PartnerCtaText, PartnerCtaImage } from "./partner-cta-content";

export function PartnerCtaSection() {
  const contentRef = useScrollReveal<HTMLDivElement>();
  const imageRef = useScrollReveal<HTMLDivElement>({ direction: "right", delay: 0.15 });

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_20%_50%,rgba(249,115,22,0.12),transparent_50%)]" />
        <div className="absolute right-0 bottom-0 h-full w-full bg-[radial-gradient(circle_at_80%_80%,rgba(139,92,246,0.15),transparent_40%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          <div ref={contentRef} className="flex-1 text-center lg:text-left">
            <PartnerCtaText />
          </div>

          <div ref={imageRef} className="flex-1">
            <PartnerCtaImage />
          </div>
        </div>
      </div>
    </section>
  );
}
