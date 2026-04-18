"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { AnimatedButton } from "@/components/ui/animated-button";
import { ArrowRight } from "lucide-react";

export function PartnerCtaSectionFinal() {
  const contentRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="partner-cta"
      className="relative overflow-hidden bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-full w-full bg-[radial-gradient(circle_at_70%_30%,rgba(249,115,22,0.12),transparent_50%)]" />
        <div className="absolute left-0 bottom-0 h-full w-full bg-[radial-gradient(circle_at_20%_80%,rgba(139,92,246,0.15),transparent_40%)]" />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8"
      >
        <span className="mb-4 inline-block rounded-full border border-secondary/30 bg-primary-800/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary backdrop-blur-sm">
          Get Started Today
        </span>
        <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          Start Earning
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-primary-200/80">
          Join KINPASS today. Free dashboard, zero upfront costs, and instant
          access to thousands of parents looking for activities.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <AnimatedButton href="mailto:partners@kinpass.com" variant="secondary" size="lg">
            Join Us
            <ArrowRight className="ml-2 h-4 w-4" />
          </AnimatedButton>
          <AnimatedButton
            href="/contact"
            variant="outline"
            size="lg"
            className="border-primary-400/30 text-white hover:bg-white/10 hover:text-white"
          >
            Talk to Our Team
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
}
