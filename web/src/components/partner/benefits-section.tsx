"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import {
  Users, ClipboardCheck, BarChart3, CreditCard, ListChecks, MapPin,
} from "lucide-react";

const BENEFITS = [
  {
    icon: Users,
    title: "Smart Class Roster",
    description: "See child ages, medical notes, allergies, and emergency contacts at a glance — everything you need for safe classes.",
    color: "#3B82F6",
  },
  {
    icon: ClipboardCheck,
    title: "Attendance Booking",
    description: "QR check-in on arrival to confirm attendance. Still get 50% payout if no-show upon confirmed booking.",
    color: "#10B981",
  },
  {
    icon: BarChart3,
    title: "Revenue Analytics",
    description: "Track bookings, revenue, and occupancy across all locations with real-time dashboards and CSV exports.",
    color: "#7C3AED",
  },
  {
    icon: CreditCard,
    title: "Automatic Payouts",
    description: "Get paid weekly via Stripe Connect. No invoicing, no chasing payments. Transparent commission.",
    color: "#F97316",
  },
  {
    icon: ListChecks,
    title: "Waitlist Management",
    description: "When a class is full, parents join a waitlist. When a spot opens, they get notified automatically.",
    color: "#EF4444",
  },
  {
    icon: MapPin,
    title: "Multi-Location Support",
    description: "Manage all your branches from one dashboard. Separate schedules, staff, and reporting per location.",
    color: "#6366F1",
  },
];

export function BenefitsSection() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const items = grid.querySelectorAll("[data-benefit]");

    items.forEach((item, i) => {
      const direction = i % 2 === 0 ? -40 : 40;
      gsap.set(item, { opacity: 0, x: direction });
    });

    const trigger = ScrollTrigger.create({
      trigger: grid,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(items, {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
        });
      },
    });

    return () => { trigger.kill(); };
  }, []);

  return (
    <SectionWrapper id="benefits">
      <div ref={titleRef} className="mb-14 text-center">
        <span className="mb-3 inline-block rounded-full bg-primary-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
          Partner Dashboard
        </span>
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
          Everything You Need to Manage Classes
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
          A free dashboard built specifically for children&apos;s activity providers —
          with safety and simplicity at the core.
        </p>
      </div>

      <div ref={gridRef} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {BENEFITS.map((benefit) => {
          const Icon = benefit.icon;
          return (
            <article
              key={benefit.title}
              data-benefit
              className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
            >
              <div
                className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-[0.06] transition-transform duration-300 group-hover:scale-150"
                style={{ backgroundColor: benefit.color }}
              />
              <div className="relative">
                <div
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: `${benefit.color}12` }}
                >
                  <Icon className="h-7 w-7" style={{ color: benefit.color }} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  {benefit.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
