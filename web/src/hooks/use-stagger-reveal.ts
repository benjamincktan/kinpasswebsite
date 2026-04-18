"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCROLL_TRIGGER_DEFAULTS, STAGGER } from "@/lib/animations";

interface StaggerRevealOptions {
  stagger?: number;
  duration?: number;
  y?: number;
  scale?: number;
  childSelector?: string;
}

export function useStaggerReveal<T extends HTMLElement = HTMLDivElement>(
  options: StaggerRevealOptions = {}
) {
  const ref = useRef<T>(null);
  const {
    stagger = STAGGER.normal,
    duration = 0.7,
    y = 40,
    scale,
    childSelector = ":scope > *",
  } = options;

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const children = container.querySelectorAll(childSelector);
    if (children.length === 0) return;

    const fromVars: gsap.TweenVars = { opacity: 0, y };
    if (scale !== undefined) fromVars.scale = scale;

    gsap.set(children, fromVars);

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: SCROLL_TRIGGER_DEFAULTS.start,
      once: true,
      onEnter: () => {
        const toVars: gsap.TweenVars = {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease: "power3.out",
        };
        if (scale !== undefined) toVars.scale = 1;
        gsap.to(children, toVars);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [stagger, duration, y, scale, childSelector]);

  return ref;
}
