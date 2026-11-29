// ============================================================
// PORTFOLIO CONFIGURATION — Syed Saqif
// ============================================================
// All personal content lives here.
// ============================================================

export const siteConfig = {
  name: "Syed Saqif",
  title: "Syed Saqif — Software Developer",
  description:
    "Second-year BTech IT student at Heritage Institute of Technology, Kolkata. Building full-stack web applications with Next.js, TypeScript, Python, and FastAPI.",
  url: "https://developer-portfolio-six-iota.vercel.app",
};

// ─── Personal ────────────────────────────────────────────────
export const personal = {
  name: "Syed Saqif",
  tagline: "I build software that solves real problems.",
  bio: "I'm a second-year BTech Information Technology student at Heritage Institute of Technology, Kolkata, focused on practical software development. I build modern full-stack web applications with Next.js, TypeScript, Python, and FastAPI — turning real-world ideas into reliable, well-engineered products.",
  education: "Heritage Institute of Technology, Kolkata",
  degree: "BTech Information Technology — 2nd Year",
  location: "Kolkata, India",
  email: "syedsaqif03@gmail.com",
  resumeUrl: null as string | null, // Hidden until finalized
};

// ─── Social Links ────────────────────────────────────────────
export const social = {
  github: "https://github.com/syedsaqif",
  linkedin: "https://www.linkedin.com/in/syedsaqifhossain/",
  instagram: "https://www.instagram.com/i_msyedsaqif/",
};

// ─── Skills ──────────────────────────────────────────────────
export const skills = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML & CSS"],
  },
  {
    category: "Backend",
    items: ["FastAPI", "Node.js", "REST APIs"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "SQLite", "SQLAlchemy"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git & GitHub", "VS Code", "Postman", "Vercel"],
  },
];

// ─── Projects ────────────────────────────────────────────────
export const projects = [
  {
    id: "agentgate",
    title: "AgentGate",
    description: "A financial safety gateway for AI agents.",
    longDescription:
      "AgentGate checks payment requests from AI agents against spending limits, flags risky transactions for human approval, and records each decision in a verifiable audit trail.",
    tags: ["React", "TypeScript", "FastAPI", "SQLite"],
    githubUrl: "https://github.com/syedsaqif/AgentGate",
    liveUrl: "https://agentgate-visitor.onrender.com",
    featured: true,
    stackSummary: "React + FastAPI + SQLite",
    features: [
      { icon: "wallet", title: "Spending limits", description: "Each payment must fit the account holder's budget and approved payee list." },
      { icon: "inbox", title: "Approval inbox", description: "When a payment needs review, the account holder can approve or reject it before funds move." },
      { icon: "audit", title: "Verifiable audit trail", description: "Signed, linked records let reviewers trace each decision and detect altered entries." },
    ],
  },
  {
    id: "krishi-market",
    title: "Krishi Market",
    description:
      "A full-stack agricultural marketplace built to connect farmers directly with buyers, featuring crop listings, pricing visibility, and an accessible buyer-seller workflow.",
    longDescription:
      "A full-stack agricultural marketplace designed to facilitate direct trade between farmers and buyers. Features crop listings, price discovery, and a clean buyer-seller interface built with Next.js, FastAPI, and PostgreSQL.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "Tailwind CSS",
      "PostgreSQL",
      "SQLAlchemy",
    ],
    githubUrl: "https://github.com/syedsaqif/krishi-market-showcase",
    liveUrl: "https://krishimarket-frontend.onrender.com/",
    stackSummary: "Next.js + FastAPI + PostgreSQL",
    features: [
      { icon: "sprout", title: "Direct Farmer-to-Buyer Portal", description: "Marketplace interface enabling direct crop listings and buyer inquiries without complex distribution channels." },
      { icon: "trend", title: "Transparent Price Discovery", description: "Clear commodity price visibility to assist farmers and buyers with informed transactions." },
      { icon: "cpu", title: "Full-Stack Architecture", description: "Next.js App Router client connected to a Python FastAPI backend with PostgreSQL database." },
    ],
    featured: true,
  },
] as const;

// ─── Experience & Achievements ───────────────────────────────
// Empty until confirmed achievements are ready
export const achievements: Achievement[] = [];

export type AchievementType =
  | "hackathon"
  | "activity"
  | "award"
  | "certification";

export interface Achievement {
  id: string;
  type: AchievementType;
  title: string;
  organization: string;
  date: string;
  description: string;
  url?: string;
}
