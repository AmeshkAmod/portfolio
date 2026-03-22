import type { LucideIcon } from "lucide-react";

export type ThemeMode = "dark" | "light";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface FeaturedProject {
  index: string;
  title: string;
  year: string;
  description: string;
  tags: string[];
  linkLabel: string;
  linkHref: string;
}

export interface StackGroup {
  title: string;
  items: string[];
}

export interface TimelineItem {
  date: string;
  role: string;
  company: string;
  summary: string;
}

export interface ContactItem {
  label: string;
  value: string;
  href: string;
}

export interface HeroMetric {
  label: string;
  value: string;
}
