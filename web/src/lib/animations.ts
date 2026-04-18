export const ANIMATION_DEFAULTS = {
  duration: 0.8,
  ease: "power3.out",
} as const;

export const FADE_UP = {
  from: { opacity: 0, y: 40 },
  to: { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
} as const;

export const FADE_IN = {
  from: { opacity: 0 },
  to: { opacity: 1, duration: 0.6, ease: "power2.out" },
} as const;

export const SLIDE_LEFT = {
  from: { opacity: 0, x: -60 },
  to: { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" },
} as const;

export const SLIDE_RIGHT = {
  from: { opacity: 0, x: 60 },
  to: { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" },
} as const;

export const SCALE_IN = {
  from: { opacity: 0, scale: 0.95 },
  to: { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" },
} as const;

export const STAGGER = {
  fast: 0.08,
  normal: 0.12,
  slow: 0.2,
} as const;

export const SCROLL_TRIGGER_DEFAULTS = {
  start: "top 85%",
  end: "bottom 20%",
  toggleActions: "play none none none",
} as const;
