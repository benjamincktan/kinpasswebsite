"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { calculateMonthlyEarnings } from "@/lib/pricing";
import { Calculator } from "lucide-react";

export function EarningsCalculator() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const [classesPerWeek, setClassesPerWeek] = useState(10);
  const [spotsPerClass, setSpotsPerClass] = useState(8);
  const [pricePerSpot, setPricePerSpot] = useState(30);
  const [fillRate, setFillRate] = useState(70);

  const displayRef = useRef<HTMLSpanElement>(null);
  const prevEarnings = useRef(0);

  const monthlyEarnings = calculateMonthlyEarnings({
    classesPerWeek,
    spotsPerClass,
    pricePerSpot,
    fillRate,
  });

  const animateValue = useCallback(() => {
    if (!displayRef.current) return;
    const proxy = { val: prevEarnings.current };
    gsap.to(proxy, {
      val: monthlyEarnings,
      duration: 0.5,
      ease: "power2.out",
      onUpdate: () => {
        if (displayRef.current) {
          displayRef.current.textContent = `RM ${Math.round(proxy.val).toLocaleString()}`;
        }
      },
    });
    prevEarnings.current = monthlyEarnings;
  }, [monthlyEarnings]);

  useEffect(() => {
    const timeout = setTimeout(animateValue, 300);
    return () => clearTimeout(timeout);
  }, [animateValue]);

  return (
    <SectionWrapper id="earnings" className="bg-gray-50/80">
      <div ref={titleRef} className="mb-14 text-center">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
          <Calculator className="h-3.5 w-3.5" />
          Demo Calculator
        </span>
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
          Estimate Your Earnings
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
          Find out how much you could potentially earn with KINPASS. Adjust the
          sliders to match your business.
        </p>
      </div>

      <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-card">
        <div className="grid md:grid-cols-2">
          <div className="space-y-7 p-8 sm:p-10">
            <SliderField label="Classes per week" value={classesPerWeek} min={1} max={50} onChange={setClassesPerWeek} />
            <SliderField label="Slots per class" value={spotsPerClass} min={1} max={30} onChange={setSpotsPerClass} />
            <SliderField label="Price for slot (RM)" value={pricePerSpot} min={10} max={100} onChange={setPricePerSpot} />
            <SliderField label="Average fill rate" value={fillRate} min={10} max={100} suffix="%" onChange={setFillRate} />
          </div>

          <div className="flex flex-col items-center justify-center bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 p-8 sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.15),transparent_60%)]" />
            <p className="relative text-sm font-medium uppercase tracking-wider text-primary-300">
              Estimated Monthly Earnings
            </p>
            <output
              className="relative mt-3 text-5xl font-extrabold tracking-tight text-white sm:text-6xl"
              aria-live="polite"
            >
              <span ref={displayRef}>RM {monthlyEarnings.toLocaleString()}</span>
            </output>
            <p className="relative mt-4 text-center text-xs leading-relaxed text-primary-400">
              Results are estimates only.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function SliderField({
  label, value, min, max, suffix = "", onChange,
}: {
  label: string; value: number; min: number; max: number; suffix?: string; onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <span className="rounded-lg bg-primary-50 px-3 py-1 text-sm font-bold text-primary">
          {value}{suffix}
        </span>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-primary" style={{ width: `${pct}%` }} />
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="relative z-10 w-full cursor-pointer"
          aria-label={label}
        />
      </div>
    </div>
  );
}
