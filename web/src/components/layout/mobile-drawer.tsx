"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { X } from "lucide-react";
import type { NavLink } from "@/types";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLink[];
  ctaLabel: string;
  ctaHref: string;
}

export function MobileDrawer({
  isOpen,
  onClose,
  links,
  ctaLabel,
  ctaHref,
}: MobileDrawerProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const firstFocusableRef = useRef<HTMLButtonElement>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
      firstFocusableRef.current?.focus();

      if (overlayRef.current && drawerRef.current) {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: "power2.out" }
        );
        gsap.fromTo(
          drawerRef.current,
          { x: "100%" },
          { x: "0%", duration: 0.4, ease: "power3.out" }
        );
      }
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        ref={drawerRef}
        className="absolute right-0 top-0 h-full w-72 bg-white p-6 shadow-xl"
        aria-label="Mobile navigation"
      >
        <div className="mb-8 flex items-center justify-between">
          <img src="/images/logo/Kin Pass_Logo.png" alt="KINPASS" width={96} height={24} className="h-5 w-auto" />
          <button
            ref={firstFocusableRef}
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <ul className="space-y-1">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={onClose}
                className="block rounded-lg px-4 py-3 text-base font-medium text-gray-700 hover:bg-primary-50 hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <a
            href={ctaHref}
            className="block w-full rounded-xl bg-primary px-6 py-3 text-center text-sm font-semibold text-white hover:bg-primary-700"
          >
            {ctaLabel}
          </a>
        </div>
      </nav>
    </div>
  );
}
