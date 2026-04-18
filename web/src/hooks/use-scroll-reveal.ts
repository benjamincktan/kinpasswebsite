"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCROLL_TRIGGER_DEFAULTS } from "@/lib/animations";

interface ScrollRevealOptions {
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null);
  const {
    direction = "up",
    delay = 0,
    duration = 0.8,
    distance = 40,
    once = true,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const axis = direction === "up" || direction === "down" ? "y" : "x";
    const sign =
      direction === "down" || direction === "right" ? -distance : distance;

    gsap.set(el, { opacity: 0, [axis]: sign });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: SCROLL_TRIGGER_DEFAULTS.start,
      once,
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          [axis]: 0,
          duration,
          delay,
          ease: "power3.out",
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [direction, delay, duration, distance, once]);

  return ref;
}
