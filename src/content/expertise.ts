import type { ProjectId } from "./projects";

export type Tier = "production" | "built" | "foundations";

/** The projects, plus the MyKaab apps described in the journey. */
export type EvidenceId = ProjectId | "mykaab-app";

export type Skill = {
  name: string;
  tier: Tier;
  /** Projects where the code shows this skill in use. */
  projects: EvidenceId[];
  /** What the skill does in each of them, in one line. */
  evidence?: Partial<Record<EvidenceId, string>>;
  note?: string;
};

export const tiers: { id: Tier; label: string; description: string }[] = [
  {
    id: "production",
    label: "In production",
    description: "Running on a live site today: triax.com.ng, and the two independent projects, Chronos and the Human Nature Simulator.",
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

export const matrixColumns: { id: EvidenceId; label: string }[] = [
  { id: "agent", label: "AI Agent" },
  { id: "website", label: "Website" },
  { id: "simulator", label: "Simulator" },
  { id: "chronos", label: "Chronos" },
  { id: "studio", label: "Studio" },
  { id: "shop", label: "Shop" },
  { id: "cent", label: "Cent Mira" },
  { id: "habits", label: "Habits" },
  { id: "mykaab-app", label: "MyKaab app" },
];

export const skills: Skill[] = [
  {
    name: "Next.js · React",
    tier: "production",
    projects: ["website", "chronos", "simulator", "cent"],
    evidence: {
      website: "Next.js 16 and React 19, running at triax.com.ng.",
      chronos: "Next.js 16 with every page prerendered, live on Vercel.",
      simulator: "React 19 on Vite, with the whole society in one Zustand store.",
      cent: "A React 19 single-page storefront and back office, served by Flask.",
    },
  },
  {
    name: "TypeScript",
    tier: "production",
    projects: ["website", "simulator", "chronos", "cent"],
    evidence: {
      website: "The language of the whole site and its admin.",
      simulator: "An 8,360-line simulation engine with no React or DOM in it.",
      chronos: "Typed content: events, years and what-if scenarios checked by a script.",
      cent: "The storefront, the back office and their tests.",
    },
  },
  {
    name: "PostgreSQL",
    tier: "production",
    projects: ["website", "shop", "habits"],
    evidence: {
      website: "Holds the content behind the custom admin.",
      shop: "CHECK constraints, atomic stock updates and 17 migrations.",
      habits: "Composite keys enforce ownership and make check-ins idempotent.",
    },
  },
  {
    name: "Prisma",
    tier: "production",
    projects: ["website"],
    evidence: {
      website: "Data access for the site and its three-role admin.",
    },
  },
  {
    name: "CSS, Canvas & SVG motion",
    tier: "production",
    projects: ["website", "chronos", "simulator", "shop"],
    evidence: {
      website: "A hand-written canvas globe and six drawn hero scenes, no motion library.",
      chronos: "An SVG year dial and an atlas drawn without a map library.",
      simulator: "A force-directed network and line charts in hand-written SVG.",
      shop: "Server-rendered pages with hand-written CSS and ES modules, no build step.",
    },
  },
  {
    name: "SEO & structured data",
    tier: "production",
    projects: ["website", "chronos", "cent"],
    evidence: {
      website: "A dynamic sitemap, per-page metadata and JSON-LD on every page type.",
      chronos: "JSON-LD for events, people and pages, and a share card for each year.",
      cent: "Each URL is sent with its content, share tags and structured data filled in.",
    },
  },
  {
    name: "Playwright & axe testing",
    tier: "production",
    projects: ["website", "chronos", "cent"],
    evidence: {
      website: "Scans every page in the sitemap, in both themes, at two sizes.",
      chronos: "72 Playwright tests, run on desktop and phone profiles.",
      cent: "25 browser tests, including a forged payment callback.",
    },
  },
  {
    name: "Simulation & systems design",
    tier: "production",
    projects: ["simulator"],
    evidence: {
      simulator: "A seeded engine: 18 phases a day, conserved money, recorded causes.",
    },
  },
  {
    name: "GitHub Actions CI",
    tier: "production",
    projects: ["website"],
    evidence: {
      website: "The pipeline added on the first day of hardening.",
    },
  },

  {
    name: "Python",
    tier: "built",
    projects: ["agent", "studio", "shop"],
    evidence: {
      agent: "The whole agent: retrieval, routing, voice and evaluation.",
      studio: "The animation engine, built with Claude Code under my direction.",
      shop: "The Flask backend.",
    },
  },
  {
    name: "Retrieval (BM25 + embeddings)",
    tier: "built",
    projects: ["agent"],
    evidence: {
      agent: "A hand-written BM25 index fused with MiniLM embeddings.",
    },
  },
  {
    name: "LLM integration & fallback",
    tier: "built",
    projects: ["agent"],
    evidence: {
      agent: "One retry, then a smaller model, only for failures it can fix.",
    },
  },
  {
    name: "AI evaluation harnesses",
    tier: "built",
    projects: ["agent"],
    evidence: {
      agent: "Separate harnesses for routing, retrieval, answers and speech.",
    },
  },
  {
    name: "Speech-to-text & TTS",
    tier: "built",
    projects: ["agent", "studio"],
    evidence: {
      agent: "Whisper with a product-name prompt, and an Azure Nigerian English voice.",
      studio: "Character voices generated with Azure and ElevenLabs.",
    },
  },
  {
    name: "WebRTC voice (Pipecat)",
    tier: "built",
    projects: ["agent"],
    evidence: {
      agent: "Live browser calls that the caller can interrupt.",
    },
  },
  {
    name: "FastAPI",
    tier: "built",
    projects: ["agent"],
    evidence: {
      agent: "The HTTP API built for the Triax website.",
    },
  },
  {
    name: "Flask & SQLAlchemy",
    tier: "built",
    projects: ["shop", "cent"],
    evidence: {
      shop: "A JSON API and server-rendered pages over SQLAlchemy 2.",
      cent: "Thin routes over services for pricing, stock, orders and payments.",
    },
  },
  {
    name: "Go (standard library)",
    tier: "built",
    projects: ["habits"],
    evidence: {
      habits: "Routing, SQL and logging with net/http, database/sql and slog.",
    },
  },
  {
    name: "Auth, sessions & CSRF",
    tier: "built",
    projects: ["shop", "habits", "website", "cent"],
    evidence: {
      shop: "JWTs in httpOnly cookies, CSRF double-submit, revocable sessions.",
      habits: "Only SHA-256 hashes of session tokens are stored.",
      website: "An admin guard, and authorisation on server actions.",
      cent: "httpOnly cookie sessions; the admin role is read from the database on each request.",
    },
  },
  {
    name: "Payments (Paystack)",
    tier: "built",
    projects: ["shop", "cent"],
    evidence: {
      shop: "Signed webhooks, exact-amount checks and automatic refunds. Tested; the live demo simulates payment.",
      cent: "Verified on the server, on return and by webhook. Not yet used live.",
    },
  },
  {
    name: "OpenAPI",
    tier: "built",
    projects: ["habits"],
    evidence: {
      habits: "A 3.1 specification, checked against the route table by a test.",
    },
  },
  {
    name: "pytest",
    tier: "built",
    projects: ["agent", "shop", "cent"],
    evidence: {
      agent: "509 test functions that need no network or API keys.",
      shop: "360 API and page tests, plus six browser journeys.",
      cent: "68 backend tests.",
    },
  },
  {
    name: "Claude Code workflows",
    tier: "built",
    projects: ["studio", "simulator", "chronos", "cent"],
    evidence: {
      studio: "Seven skills, with an approval gate at every stage.",
      simulator: "Built from my written briefs; every commit records the co-authorship.",
      chronos: "Code and entries written to my briefs and editorial rules.",
      cent: "A full store built from written briefs, with a recorded decision for every photograph.",
    },
  },
  {
    name: "FFmpeg & headless rendering",
    tier: "built",
    projects: ["studio"],
    evidence: {
      studio: "SVG frames rasterised in headless Chrome and assembled with FFmpeg.",
    },
  },
  {
    name: "Flutter UI",
    tier: "built",
    projects: ["mykaab-app"],
    evidence: {
      "mykaab-app": "A UI redesign of an existing app.",
    },
    note: "UI redesign of an existing app",
  },

  { name: "C", tier: "foundations", projects: [], note: "CS50: memory and data structures" },
  { name: "SQL", tier: "foundations", projects: [], note: "CS50, then every backend here" },
  { name: "Docker", tier: "foundations", projects: [], note: "Exploring" },
  { name: "Redis", tier: "foundations", projects: [], note: "Exploring" },
];
