"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface CounterOptions {
  end: number;
  duration?: number;
  delay?: number;
}

export function useCounter(options: CounterOptions) {
  const { end, duration = 2, delay = 0 } = options;
  const ref = useRef<HTMLElement>(null);
  const [value, setValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;

        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: end,
          duration,
          delay,
          ease: "power2.out",
          onUpdate: () => setValue(Math.round(proxy.val)),
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [end, duration, delay]);

  return { ref, value };
}
