"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { AnimatedButton } from "@/components/ui/animated-button";
import { TrendingUp, Shield, BarChart3 } from "lucide-react";

export function PartnerHeroSection() {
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
      .fromTo(heading, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.2")
      .fromTo(subtext, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
      .fromTo(cta, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2")
      .fromTo(image, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.8 }, "-=0.5")
      .fromTo(stats, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 }, "-=0.3");
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-gradient-to-b from-primary-950 via-primary-900 to-primary-800 pt-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-[120px]" />
        <div className="absolute -left-20 bottom-20 h-[400px] w-[400px] rounded-full bg-primary-500/15 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 md:pb-28 md:pt-24 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <div data-hero-badge className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-400/30 bg-primary-800/60 px-4 py-2 backdrop-blur-sm">
              <TrendingUp className="h-4 w-4 text-secondary" />
              <span className="text-sm font-medium text-primary-200">Expand Revenue Beyond Your Regulars</span>
            </div>

            <h1 data-hero-heading className="text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              Grow Your Business By
              <span className="mt-1 block bg-gradient-to-r from-secondary via-secondary-500 to-amber-400 bg-clip-text text-transparent">
                Filling More Booking Slots
              </span>
            </h1>

            <p data-hero-subtext className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-200/80 lg:mx-0">
              Join Malaysia&apos;s leading children activity marketplace. Get a FREE
              partner dashboard and turn empty slots into earning potential — all
              with ZERO upfront cost.
            </p>

            <div data-hero-cta className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <AnimatedButton href="#partner-cta" variant="secondary" size="lg">
                Begin Partnership
              </AnimatedButton>
              <AnimatedButton
                href="#benefits"
                variant="outline"
                size="lg"
                className="border-primary-400/30 text-white hover:bg-white/10 hover:text-white"
              >
                See Benefits
              </AnimatedButton>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 lg:justify-start">
              {[
                { icon: BarChart3, value: "120+", label: "Active Partners" },
                { icon: TrendingUp, value: "40%", label: "Revenue Growth" },
                { icon: Shield, value: "0", label: "Upfront Cost" },
              ].map((stat) => (
                <div key={stat.label} data-hero-stat className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-700/50">
                    <stat.icon className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-primary-300">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div data-hero-image className="flex-1">
            <div className="relative mx-auto max-w-lg">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-secondary/30 via-primary-400/20 to-primary-600/30 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl shadow-hero ring-1 ring-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                  alt="Business professional reviewing analytics on a laptop"
                  width={1280}
                  height={853}
                  priority
                  className="h-auto w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/40 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 80V40C240 0 480 0 720 40C960 80 1200 80 1440 40V80H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
