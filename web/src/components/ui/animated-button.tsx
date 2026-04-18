"use client";

import { useRef } from "react";
import { gsap } from "gsap";

interface AnimatedButtonProps {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "default" | "lg";
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function AnimatedButton({
  children,
  href,
  variant = "primary",
  size = "default",
  className = "",
  onClick,
}: AnimatedButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseEnter = () => {
    if (ref.current) {
      gsap.to(ref.current, { scale: 1.03, duration: 0.2, ease: "power2.out" });
    }
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      gsap.to(ref.current, { scale: 1, duration: 0.2, ease: "power2.out" });
    }
  };

  const baseStyles =
    "inline-flex items-center justify-center rounded-2xl font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

  const variantStyles = {
    primary: "bg-primary text-white hover:bg-primary-700",
    secondary: "bg-secondary text-gray-900 hover:bg-secondary-600",
    outline:
      "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  };

  const sizeStyles = {
    default: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </a>
  );
}
