"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { HowItWorksTitle, HowItWorksSteps } from "./how-it-works-content";

export function HowItWorksSection() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll("[data-step-card]");

    gsap.set(cards, { opacity: 0, y: 40 });

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
        });
      },
    });

    return () => { trigger.kill(); };
  }, []);

  return (
    <SectionWrapper id="how-it-works" className="bg-gray-50/80">
      <div ref={titleRef}>
        <HowItWorksTitle />
      </div>

      <div ref={sectionRef} className="relative">
        <HowItWorksSteps />
      </div>
    </SectionWrapper>
  );
}
