import type { ProjectId } from "./projects";

export type Tier = "production" | "built" | "foundations";

export type Skill = {
  name: string;
  tier: Tier;
  /** Projects where the code shows this skill in use. */
  projects: (ProjectId | "mykaab-app")[];
  note?: string;
};

export const tiers: { id: Tier; label: string; description: string }[] = [
  {
    id: "production",
    label: "In production",
    description: "Running on a live site today: triax.com.ng.",
  },
  {
    id: "built",
    label: "Built and tested",
    description: "Used to build complete, tested projects that aren't deployed yet.",
  },
  {
    id: "foundations",
    label: "Foundations and exploring",
    description: "Learned through CS50 and study, or the next thing on the list.",
  },
];

export const matrixColumns: { id: ProjectId | "mykaab-app"; label: string }[] = [
  { id: "agent", label: "AI Agent" },
  { id: "website", label: "Website" },
  { id: "studio", label: "Studio" },
  { id: "shop", label: "Shop" },
  { id: "habits", label: "Habits" },
  { id: "mykaab-app", label: "MyKaab app" },
];

export const skills: Skill[] = [
  { name: "Next.js · React", tier: "production", projects: ["website"] },
  { name: "TypeScript", tier: "production", projects: ["website"] },
  { name: "PostgreSQL", tier: "production", projects: ["website", "shop", "habits"] },
  { name: "Prisma", tier: "production", projects: ["website"] },
  { name: "CSS, Canvas & SVG motion", tier: "production", projects: ["website", "shop"] },
  { name: "SEO & structured data", tier: "production", projects: ["website"] },
  { name: "Playwright & axe testing", tier: "production", projects: ["website"] },
  { name: "GitHub Actions CI", tier: "production", projects: ["website"] },

  { name: "Python", tier: "built", projects: ["agent", "studio", "shop"] },
  { name: "Retrieval (BM25 + embeddings)", tier: "built", projects: ["agent"] },
  { name: "LLM integration & fallback", tier: "built", projects: ["agent"] },
  { name: "AI evaluation harnesses", tier: "built", projects: ["agent"] },
  { name: "Speech-to-text & TTS", tier: "built", projects: ["agent", "studio"] },
  { name: "WebRTC voice (Pipecat)", tier: "built", projects: ["agent"] },
  { name: "FastAPI", tier: "built", projects: ["agent"] },
  { name: "Flask & SQLAlchemy", tier: "built", projects: ["shop"] },
  { name: "Go (standard library)", tier: "built", projects: ["habits"] },
  { name: "Auth, sessions & CSRF", tier: "built", projects: ["shop", "habits", "website"] },
  { name: "Payments (Paystack)", tier: "built", projects: ["shop"] },
  { name: "OpenAPI", tier: "built", projects: ["habits"] },
  { name: "pytest", tier: "built", projects: ["agent", "shop"] },
  { name: "Claude Code workflows", tier: "built", projects: ["studio"] },
  { name: "FFmpeg & headless rendering", tier: "built", projects: ["studio"] },
  { name: "Flutter UI", tier: "built", projects: ["mykaab-app"], note: "UI redesign of an existing app" },

  { name: "C", tier: "foundations", projects: [], note: "CS50: memory and data structures" },
  { name: "SQL", tier: "foundations", projects: [], note: "CS50, then every backend here" },
  { name: "Docker", tier: "foundations", projects: [], note: "Exploring" },
  { name: "Redis", tier: "foundations", projects: [], note: "Exploring" },
];
