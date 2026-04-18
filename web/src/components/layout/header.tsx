"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { Menu } from "lucide-react";
import { MobileDrawer } from "./mobile-drawer";
import { USER_NAV_LINKS, PARTNER_NAV_LINKS } from "@/lib/constants";

interface HeaderProps {
  variant?: "user" | "partner";
}

export function Header({ variant = "user" }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const allLinks = variant === "user" ? USER_NAV_LINKS : PARTNER_NAV_LINKS;
  const navLinks = allLinks.slice(0, -1);
  const ctaLink = allLinks[allLinks.length - 1];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      gsap.to(window, {
        scrollTo: { y: href, offsetY: 80 },
        duration: 0.8,
        ease: "power2.inOut",
      });
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 shadow-sm backdrop-blur-xl"
            : "bg-transparent"
        }`}
        role="banner"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="KINPASS home">
            <Image
              src={scrolled ? "/images/logo/Kin Pass_Logo.png" : "/images/logo/Kin Pass_Logo_White.png"}
              alt="KINPASS"
              width={140}
              height={36}
              className="h-6 w-auto transition-opacity"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={ctaLink.href}
              onClick={(e) => handleAnchorClick(e, ctaLink.href)}
              className={`ml-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                scrolled
                  ? "bg-secondary text-white hover:bg-secondary-600"
                  : "bg-secondary/90 text-white ring-1 ring-secondary/50 backdrop-blur-sm hover:bg-secondary"
              }`}
            >
              {ctaLink.label}
            </a>
          </nav>

          <button
            className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors md:hidden ${
              scrolled ? "text-gray-700 hover:bg-gray-100" : "text-white hover:bg-white/10"
            }`}
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        links={navLinks}
        ctaLabel={ctaLink.label}
        ctaHref={ctaLink.href}
      />
    </>
  );
}
