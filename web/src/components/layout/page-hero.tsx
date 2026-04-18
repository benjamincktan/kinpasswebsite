"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { PageHeroContent } from "./page-hero-content";

interface PageHeroProps {
  badge: string;
  title: string;
  description: React.ReactNode;
  badgeClassName?: string;
}

export function PageHero({ badge, title, description, badgeClassName }: PageHeroProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll("[data-animate]");
    gsap.fromTo(items, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" });
  }, []);

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-primary-950 via-primary-900 to-primary-800 pt-28 pb-16 md:pb-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-primary-600/20 blur-[120px]" />
        <div className="absolute -right-20 bottom-0 h-[300px] w-[300px] rounded-full bg-secondary/10 blur-[100px]" />
      </div>
      <div ref={ref} className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <PageHeroContent badge={badge} title={title} description={description} badgeClassName={badgeClassName} />
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 60V30C360 0 720 0 1080 30C1260 45 1350 52 1440 30V60H0Z" fill="white" />
        </svg>
      </div>
    </div>
  );
}
