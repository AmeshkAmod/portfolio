import { Github, Linkedin, Mail } from "lucide-react";
import type {
  ContactItem,
  FeaturedProject,
  HeroMetric,
  NavItem,
  SocialLink,
  StackGroup,
  TimelineItem,
} from "../types/portfolio";

export const navItems: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Career", href: "#career" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/AmeshkAmod", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ameshk/", icon: Linkedin },
  { label: "Email", href: "mailto:ameshamod1@gmail.com", icon: Mail },
];

export const featuredProjects: FeaturedProject[] = [
  {
    index: "01",
    title: "E-commerce Platform",
    year: "2025",
    description:
      "A full-stack MERN application with JWT authentication, RBAC, cart flow, order creation, admin controls, and modular backend structure.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    linkLabel: "View GitHub",
    linkHref: "https://github.com/AmeshkAmod",
  },
  {
    index: "02",
    title: "Uniscript Internship",
    year: "2025",
    description:
      "Production-level work across reusable React components, REST API integration, and debugging in a startup workflow.",
    tags: ["React", "REST APIs", "MongoDB", "Git", "Team Workflow"],
    linkLabel: "View LinkedIn",
    linkHref: "https://www.linkedin.com/in/ameshk/",
  },
  {
    index: "03",
    title: "Veterinary ERP SaaS",
    year: "2026 - Present",
    description:
      "An ERP-style SaaS platform for veterinary workflows covering appointments, client and pet records, billing, operational management, and product-focused dashboard experiences.",
    tags: ["SaaS", "ERP", "Veterinary", "Dashboard", "Operations"],
    linkLabel: "Request Demo Details",
    linkHref: "mailto:ameshamod1@gmail.com",
  },
  {
    index: "04",
    title: "Python Backend Sprint",
    year: "2025",
    description:
      "Python-based backend scripts and utilities with a focus on modular programming, testing support, and debugging improvements.",
    tags: ["Python", "Utilities", "Testing", "Debugging"],
    linkLabel: "Send Email",
    linkHref: "mailto:ameshamod1@gmail.com",
  },
];

export const stackGroups: StackGroup[] = [
  {
    title: "Frontend",
    items: ["React", "JavaScript", "TypeScript", "HTML5", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "Python", "JWT", "RBAC"],
  },
  {
    title: "Workflow",
    items: ["MongoDB", "Git", "GitHub", "Figma", "Debugging", "Clean Architecture"],
  },
];

export const timeline: TimelineItem[] = [
  {
    date: "Jan 2026 - Present",
    role: "Full Stack Developer / SaaS Development",
    company: "DoctoSmart",
    summary:
      "Worked on DoctoSmart, a clinic management SaaS focused on appointments, patient records, billing, inventory and operational efficiency for healthcare practices.",
  },
  {
    date: "Jul 2025 - Dec 2025",
    role: "Software Development Intern",
    company: "Uniscript",
    summary:
      "Built reusable React components, integrated RESTful APIs, and contributed to production-level MERN features in an active team environment.",
  },
  {
    date: "Feb 2025",
    role: "Intern",
    company: "Regional Technologies",
    summary:
      "Worked on Python backend logic, modular utility scripts, and debugging-focused improvements that strengthened backend problem solving.",
  },
  {
    date: "Jun 2022 - Mar 2025",
    role: "Bachelor of Computer Science",
    company: "College of Applied Science Vazhakkad",
    summary:
      "Built the academic foundation for full-stack development, databases, software design, and project-oriented technical learning.",
  },
];

export const contactItems: ContactItem[] = [
  { label: "Email", value: "ameshamod1@gmail.com", href: "mailto:ameshamod1@gmail.com" },
  { label: "Phone", value: "+91 7736122614", href: "tel:7736122614" },
  { label: "LinkedIn", value: "linkedin.com/in/ameshk", href: "https://www.linkedin.com/in/ameshk/" },
  { label: "GitHub", value: "github.com/AmeshkAmod", href: "https://github.com/AmeshkAmod" },
];

export const heroMetrics: HeroMetric[] = [
  { label: "Stack", value: "MERN + Python" },
  { label: "Domain", value: "SaaS / ERP / Healthtech" },
  { label: "Focus", value: "Scalable products" },
];

export const revealTransition = {
  duration: 0.8,
  ease: [0.22, 1, 0.36, 1] as const,
};
