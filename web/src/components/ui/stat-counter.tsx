"use client";

import { useCounter } from "@/hooks/use-counter";

interface StatCounterProps {
  value: number;
  suffix: string;
  label: string;
  delay?: number;
  dark?: boolean;
}

export function StatCounter({ value, suffix, label, delay = 0, dark = false }: StatCounterProps) {
  const { ref, value: displayValue } = useCounter({ end: value, delay });

  return (
    <div className="text-center">
      <dt
        ref={ref as React.RefObject<HTMLElement>}
        className={`text-4xl font-extrabold tracking-tight sm:text-5xl ${dark ? "text-white" : "text-primary"}`}
      >
        {displayValue.toLocaleString()}
        {suffix}
      </dt>
      <dd className={`mt-2 text-sm font-medium ${dark ? "text-primary-300" : "text-gray-500"}`}>{label}</dd>
    </div>
  );
}
