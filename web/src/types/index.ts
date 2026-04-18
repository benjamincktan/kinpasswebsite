export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface Plan {
  id: string;
  name: string;
  subtitle: string;
  credits: number;
  price: number;
  popular?: boolean;
  features: string[];
  advanceBookingDays: number;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}
