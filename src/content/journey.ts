// Every date below comes from Ben's CV or from git history (first-commit
// hashes are real). Nothing is estimated.

export type Milestone = {
  date: string;
  title: string;
  body: string;
  /** Real commit, where the milestone has one. */
  commit?: string;
  kind: "study" | "work" | "project";
  href?: string;
  /** Internal case-study link. */
  slug?: string;
};

export const journey: Milestone[] = [
  {
    date: "2018 – 2023",
    title: "B.Sc. Industrial Chemistry, University of Jos",
    body: "Taught me a way of working before it taught me any reactions: change one variable, measure, repeat.",
    kind: "study",
  },
  {
    date: "2025 – 2026",
    title: "Harvard CS50: Introduction to Computer Science",
    body: "Memory and data structures by hand in C, then Python and SQL. MolecularLogic is a small C project from that period.",
    kind: "study",
    href: "https://github.com/benokwulu-lgtm/MolecularLogic",
  },
  {
    date: "Jun 2026",
    title: "A first Flask API",
    body: "A learning e-commerce backend built one milestone at a time: JWT authentication and product CRUD. The groundwork for the Tech Shop.",
    commit: "9bb98dd",
    kind: "project",
    href: "https://github.com/benokwulu-lgtm/cent_mira_backend",
  },
  {
    date: "1 Jul 2026",
    title: "Joined Triax Technologies as an IT Assistant",
    body: "Two days later the Tech Shop repository had its first commit.",
    kind: "work",
  },
  {
    date: "Jul – Oct 2026",
    title: "Triax Tech Shop",
    body: "From scaffold to Paystack payments and automatic refunds over 79 commits, including a one-day security hardening pass. Rebuilt and deployed in December as Tech Shop.",
    commit: "d0f74c2",
    kind: "project",
    slug: "tech-shop",
  },
  {
    date: "Sep 2026",
    title: "Learning Go: the Habit Tracker",
    body: "A standard-library API, then a November audit and rebuild with streaks, tests and an OpenAPI spec.",
    commit: "3827028",
    kind: "project",
    slug: "triax-habit-tracker",
  },
  {
    date: "Oct 2026",
    title: "AI Customer Care Agent",
    body: "Retrieval, evaluation harnesses, then voice: push-to-talk, an HTTP API and interruptible browser calls by mid-November.",
    commit: "cda1190",
    kind: "project",
    slug: "ai-customer-care-agent",
  },
  {
    date: "Oct 2026",
    title: "Triax website revamp begins",
    body: "An inherited codebase imported on 21 October and hardened in six phases the same day. The redesign followed within the week.",
    commit: "b0e23f6",
    kind: "project",
    slug: "triax-website",
  },
  {
    date: "Nov 2026",
    title: "MyKaab AI Advertising Studio",
    body: "A gated Claude Code production pipeline and a Python animation engine: four episodes approved in-house.",
    commit: "2ddabff",
    kind: "project",
    slug: "mykaab-ai-advertising-studio",
  },
  {
    date: "Nov – Dec 2026",
    title: "MyKaab rider and driver apps: UI redesign",
    body: "A token-based design system rolled out across the existing Flutter apps over 176 commits, then fixes from testing on real phones.",
    commit: "d5231d8",
    kind: "project",
  },
  {
    date: "Dec 2026",
    title: "triax.com.ng: launch, SEO and accessibility",
    body: "Structured data, redirects and performance work, then ten accessibility milestones and two independent test rounds.",
    commit: "bb01662",
    kind: "project",
    slug: "triax-website",
  },
  {
    date: "22 – 23 Dec 2026",
    title: "Chronos, the Internet Time Machine",
    body: "An idea from outside work, taken from a brief to a live site in two days: 126 years to step into, 89 events, and a dial to move between them.",
    commit: "ebf4dda",
    kind: "project",
    slug: "chronos",
  },
  {
    date: "22 – 24 Dec 2026",
    title: "The Human Nature Simulator",
    body: "A hundred simulated people in a browser, with the engine built first and the interface for asking why built on top of it.",
    commit: "14d0536",
    kind: "project",
    slug: "human-nature-simulator",
  },
  {
    date: "30 – 31 Dec 2026",
    title: "Cent Mira, a fashion label's store",
    body: "A June backend built out into a full store, then dressed in the label's own logo, colours and photography. Live ahead of launch.",
    commit: "edc3fd9",
    kind: "project",
    slug: "cent-mira",
  },
];
