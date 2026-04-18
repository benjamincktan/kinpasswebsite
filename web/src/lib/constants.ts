import type { Category, Plan, NavLink, FooterColumn, Stat } from "@/types";

export const CATEGORIES: Category[] = [
  {
    id: "swimming",
    name: "Swimming",
    icon: "Waves",
    color: "#3B82F6",
    description: "Learn to swim with certified instructors",
  },
  {
    id: "arts-craft",
    name: "Arts & Craft",
    icon: "Palette",
    color: "#EC4899",
    description: "Unleash creativity through art and craft",
  },
  {
    id: "stem",
    name: "S.T.E.M.",
    icon: "FlaskConical",
    color: "#10B981",
    description: "Science, technology, engineering and maths",
  },
  {
    id: "music-dance",
    name: "Music & Dance",
    icon: "Music",
    color: "#F59E0B",
    description: "Rhythm, movement and musical expression",
  },
  {
    id: "martial-arts",
    name: "Martial Arts",
    icon: "Shield",
    color: "#EF4444",
    description: "Discipline and self-defence training",
  },
  {
    id: "academic-language",
    name: "Academic & Language",
    icon: "BookOpen",
    color: "#6366F1",
    description: "Tutoring, languages and enrichment",
  },
  {
    id: "indoor-playground",
    name: "Indoor Playground",
    icon: "Smile",
    color: "#14B8A6",
    description: "Safe indoor play and exploration",
  },
  {
    id: "outdoor-recreational",
    name: "Outdoor & Recreational",
    icon: "Leaf",
    color: "#F97316",
    description: "Nature, sports and outdoor adventures",
  },
];

export const PLANS: Plan[] = [
  {
    id: "explorer",
    name: "Explorer",
    subtitle: "RM 5.00 per credit",
    credits: 12,
    price: 60,
    advanceBookingDays: 2,
    features: [
      "Access to all activities",
      "Standard booking (up to 2 days in advance)",
      "Credit rollover not allowed. Credit resets each billing cycle",
    ],
  },
  {
    id: "adventurer",
    name: "Adventurer",
    subtitle: "10% savings",
    credits: 36,
    price: 162,
    popular: true,
    advanceBookingDays: 5,
    features: [
      "10% savings",
      "Access to all activities",
      "Priority booking (up to 5 days in advance)",
      "Credit rollover allowed for one (1) billing cycle",
    ],
  },
  {
    id: "champion",
    name: "Champion",
    subtitle: "20% savings",
    credits: 108,
    price: 425,
    advanceBookingDays: 14,
    features: [
      "20% savings",
      "Access to all activities",
      "Premium booking (up to 14 days in advance)",
      "Credit rollover allowed for two (2) billing cycles",
    ],
  },
];

export const USER_NAV_LINKS: NavLink[] = [
  { label: "Activity Search", href: "#categories" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Membership Plans", href: "#plans" },
  { label: "Partner With Us", href: "/partners" },
  { label: "Download", href: "#download" },
];

export const PARTNER_NAV_LINKS: NavLink[] = [
  { label: "How It Benefits", href: "#benefits" },
  { label: "Earnings Calculator", href: "#earnings" },
  { label: "Join Us", href: "#download" },
  { label: "Log In", href: process.env.NEXT_PUBLIC_PARTNER_URL ?? "https://partner.kinpass.com" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "How It Works", href: "/#how-it-works" },
      { label: "Career", href: "/careers" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Help Center", href: "/help" },
      { label: "Language", href: "#" },
    ],
  },
  {
    title: "Partners",
    links: [
      { label: "How It Benefits", href: "/partners#benefits" },
      { label: "Calculate Your Earnings", href: "/partners#earnings" },
      { label: "Begin Our Partnership", href: "/partners#partner-cta" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Refer A Friend", href: "/referral" },
      { label: "Affiliate Program", href: "/affiliate" },
      { label: "Blog", href: "/blog" },
    ],
  },
];

export const STATS: Stat[] = [
  { value: 500, suffix: "+", label: "Activities" },
  { value: 120, suffix: "+", label: "Trusted Partners" },
  { value: 8, suffix: "", label: "Activity Categories" },
  { value: 1000, suffix: "+", label: "Happy Families" },
];
