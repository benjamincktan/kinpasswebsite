"use client";

import { StatsContent } from "./stats-content";

export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-0 h-60 w-60 rounded-full bg-secondary/10 blur-[80px]" />
        <div className="absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-primary-500/15 blur-[80px]" />
      </div>
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <StatsContent />
      </div>
    </section>
  );
}
