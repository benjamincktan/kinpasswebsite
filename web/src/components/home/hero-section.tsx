"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { HeroContent } from "./hero-content";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    const badge = section.querySelector("[data-hero-badge]");
    const heading = section.querySelector("[data-hero-heading]");
    const subtext = section.querySelector("[data-hero-subtext]");
    const cta = section.querySelector("[data-hero-cta]");
    const image = section.querySelector("[data-hero-image]");
    const stats = section.querySelectorAll("[data-hero-stat]");

    tl.fromTo(badge, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 })
      .fromTo(
        heading,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7 },
        "-=0.2",
      )
      .fromTo(
        subtext,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.3",
      )
      .fromTo(
        cta,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        "-=0.2",
      )
      .fromTo(
        stats,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 },
        "-=0.3",
      );

    // Polaroid cards — staggered entrance on page load
    const cards = section.querySelectorAll("[data-polaroid]");
    // Save each card's original inline transform so we can restore it
    const originalTransforms: string[] = [];
    cards.forEach((card) => {
      originalTransforms.push((card as HTMLElement).style.transform || "");
    });

    // Set initial hidden state
    gsap.set(cards, { opacity: 0, y: 50, scale: 0.85 });

    // Animate in with stagger, then restore original CSS transforms
    tl.to(
      cards,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(1.2)",
        onComplete: () => {
          cards.forEach((card, i) => {
            gsap.set(card, { clearProps: "all" });
            (card as HTMLElement).style.transform = originalTransforms[i]!;
            (card as HTMLElement).style.opacity = "1";
          });
        },
      },
      "-=0.5",
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-primary-950 via-primary-900 to-primary-800 pt-20"
    >
      {/* Glow effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-primary-600/20 blur-[120px]" />
        <div className="absolute -right-20 top-40 h-[400px] w-[400px] rounded-full bg-secondary/10 blur-[100px]" />
        <div className="absolute bottom-0 left-1/2 h-[300px] w-[800px] -translate-x-1/2 rounded-full bg-primary-500/10 blur-[80px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 md:pb-28 md:pt-24 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          <HeroContent />
        </div>
      </div>

      {/* Bottom wave transition */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80V40C240 0 480 0 720 40C960 80 1200 80 1440 40V80H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
