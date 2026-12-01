export type WebsiteId = "about" | "expertise" | "works" | "contact";

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const assetPath = (p: string) => `${BASE_PATH}${p}`;

export interface StoryCardMeta {
  id: WebsiteId;
  index: string;
  title: string;
  subtitle: string;
  themeLabel: string;
  previewSummary: string;
  ctaLabel: string;
  previewColors: {
    bg: string;
    accent: string;
    text: string;
  };
}

export const BRAND = {
  name: "OTTO LBS",
  fullName: "OTTO Labs",
  tagline: "AUTOMATE. INNOVATE. ELEVATE.",
  subTagline: "Building Smart Solutions for Modern Businesses",
  email: "ottostudiosltd@gmail.com",
  phone: "+91 95617 62651",
  instagram: "@ottostudiosltd.in",
  instagramUrl: "https://instagram.com/ottostudiosltd.in",
};

export const STORY_CARDS: StoryCardMeta[] = [
  {
    id: "about",
    index: "01",
    title: "About",
    subtitle: "The Studio & Philosophy",
    themeLabel: "Warm Editorial Paper",
    previewSummary:
      "Inside the mindset of OTTO LBS — how we combine design craft, automation, and business engineering.",
    ctaLabel: "Open About Website",
    previewColors: {
      bg: "#F5F1E8",
      accent: "#B45309",
      text: "#1C1917",
    },
  },
  {
    id: "expertise",
    index: "02",
    title: "Expertise",
    subtitle: "5 Core Systems We Build",
    themeLabel: "Cobalt Blueprint Lab",
    previewSummary:
      "Website Development, WhatsApp Automation, AI Agents, Custom Business Software, and Growth Systems.",
    ctaLabel: "Open Expertise Website",
    previewColors: {
      bg: "#071426",
      accent: "#38BDF8",
      text: "#F8FAFC",
    },
  },
  {
    id: "works",
    index: "03",
    title: "Our Works",
    subtitle: "Selected Case Studies",
    themeLabel: "Obsidian Studio Gallery",
    previewSummary:
      "Explore interactive web builds, automated patient desks, commerce systems, and ops command centers.",
    ctaLabel: "Open Works Website",
    previewColors: {
      bg: "#111113",
      accent: "#F59E0B",
      text: "#FAFAFA",
    },
  },
  {
    id: "contact",
    index: "04",
    title: "Contact",
    subtitle: "Project Launchpad",
    themeLabel: "Forest & Mint Studio",
    previewSummary:
      "Build your brief interactively, pick your system scope, and connect directly on WhatsApp or Email.",
    ctaLabel: "Open Connect Website",
    previewColors: {
      bg: "#ECFDF5",
      accent: "#059669",
      text: "#064E3B",
    },
  },
];

export interface ExpertiseItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: string;
  stack: string[];
  iconName: "Globe" | "MessageSquare" | "BrainCircuit" | "Laptop" | "TrendingUp";
}

export const EXPERTISE_PILLARS: ExpertiseItem[] = [
  {
    id: "web-dev",
    code: "SYS-01",
    title: "Website Development",
    subtitle: "Interactive & High-Converting Web Experiences",
    description:
      "Scroll-choreographed brand websites, Next.js web apps, and fluid motion interfaces engineered for speed and memorability.",
    metrics: "99 Performance • Sub-second load",
    stack: ["Next.js", "TypeScript", "GSAP", "Tailwind"],
    iconName: "Globe",
  },
  {
    id: "whatsapp",
    code: "SYS-02",
    title: "WhatsApp Automation",
    subtitle: "24/7 Conversational Sales & Support Pipelines",
    description:
      "Automated lead qualification, booking flows, instant catalog replies, and CRM sync directly inside WhatsApp.",
    metrics: "3.8x Faster Response • Zero Missed Leads",
    stack: ["WhatsApp API", "Webhooks", "CRM Sync", "Flows"],
    iconName: "MessageSquare",
  },
  {
    id: "ai-auto",
    code: "SYS-03",
    title: "AI Automation",
    subtitle: "Autonomous Agents & Smart Workflows",
    description:
      "Custom AI assistants, document & voice pipelines, and multi-step decision workflows that replace repetitive manual ops.",
    metrics: "40+ hrs/week Saved Per Team",
    stack: ["LLM Agents", "n8n", "Python", "RAG"],
    iconName: "BrainCircuit",
  },
  {
    id: "biz-soft",
    code: "SYS-04",
    title: "Business Software",
    subtitle: "Tailored Dashboards, Portals & Operations",
    description:
      "Bespoke inventory, invoicing, client portals, and analytics dashboards built around how your business actually runs.",
    metrics: "100% Custom Fit • Real-time Telemetry",
    stack: ["React", "PostgreSQL", "REST/GraphQL", "Cloud"],
    iconName: "Laptop",
  },
  {
    id: "growth",
    code: "SYS-05",
    title: "Growth Solutions",
    subtitle: "Funnels, Retention & Scalable Acquisition",
    description:
      "Data-backed landing funnels, automated follow-ups, and conversion optimization systems designed for measurable ROI.",
    metrics: "2.4x Avg. Conversion Lift",
    stack: ["Analytics", "A/B Funnels", "SEO", "Retargeting"],
    iconName: "TrendingUp",
  },
];

export interface WorkProject {
  id: string;
  tag: string;
  title: string;
  clientType: string;
  summary: string;
  impact: string;
  accentColor: string;
  features: string[];
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: "pulse-commerce",
    tag: "WEB + AI",
    title: "Pulse Commerce OS",
    clientType: "D2C Retail & Automated Fulfillment",
    summary:
      "An interactive storefront paired with an automated WhatsApp order tracker and AI customer concierge.",
    impact: "+164% Checkout Completion",
    accentColor: "#F59E0B",
    features: ["Scroll Story Storefront", "WhatsApp Order Bot", "Live Inventory Sync"],
  },
  {
    id: "nova-clinic",
    tag: "WHATSAPP + CRM",
    title: "NovaMed Smart Desk",
    clientType: "Multi-City Healthcare Network",
    summary:
      "Zero-friction patient appointment scheduling on WhatsApp with automated reminders, reports delivery, and doctor dashboard.",
    impact: "82% Less Front-Desk Load",
    accentColor: "#10B981",
    features: ["24/7 Slot Booking", "Auto Follow-Up", "Admin Telemetry"],
  },
  {
    id: "apex-ops",
    tag: "BUSINESS SOFTWARE",
    title: "ApexOps Command Center",
    clientType: "B2B Logistics & Billing",
    summary:
      "Unified internal platform replacing 6 spreadsheets with automated GST invoicing, dispatch tracking, and anomaly alerts.",
    impact: "14 hrs/day Ops Saved",
    accentColor: "#38BDF8",
    features: ["Automated Invoicing", "Role-Based Portal", "Smart Alerts"],
  },
  {
    id: "kinetix-studio",
    tag: "INTERACTIVE WEB",
    title: "Kinetix Brand Experience",
    clientType: "Creative Tech Launch",
    summary:
      "Motion-first launch site with narrative scroll chapters, custom pointer choreography, and sub-second page transitions.",
    impact: "4m 12s Avg. Session Time",
    accentColor: "#F43F5E",
    features: ["Scroll Choreography", "60fps Micro-Motion", "Lead Capture Funnel"],
  },
];
