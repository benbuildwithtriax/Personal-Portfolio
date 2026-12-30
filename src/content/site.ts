// Identity, contact and navigation. Everything here was supplied by Ben
// or verified against his repositories; nothing is invented.

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Ben Okwulu",
  fullName: "Benjamin Okwulu",
  role: "Software developer",
  currentPosition: "IT Assistant at Triax Technologies",
  positionSince: "2026-07-01",
  location: "Nigeria",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  title: "Ben Okwulu — Software developer",
  description:
    "Ben Okwulu is a software developer in Nigeria building AI systems, backends and web products — a retrieval-based customer care agent, the Triax Technologies website, a society of a hundred simulated people, an interactive time machine and more.",
  motto: "Repetition is the law of lasting effect.",
  // Sum of commits authored by Ben since 1 July 2026 across the eight
  // repositories behind the work shown on this site, all branches, merges
  // included (counted with git on 2026-12-30). The portfolio's own
  // repository is not counted.
  commitsSinceJuly: 695,
} as const;

export const contact = {
  emails: [
    { label: "Personal", address: "benokwulu@gmail.com" },
    { label: "Work", address: "benjamin.okwulu@triax.com.ng" },
  ],
  profiles: [
    {
      label: "GitHub",
      handle: "benokwulu-lgtm",
      href: "https://github.com/benokwulu-lgtm",
      note: "Personal projects",
    },
    {
      label: "GitHub",
      handle: "benbuildwithtriax",
      href: "https://github.com/benbuildwithtriax",
      note: "Work at Triax",
    },
    {
      label: "LinkedIn",
      handle: "Benjamin Okwulu",
      href: "https://www.linkedin.com/in/benjamin-okwulu-57ab7640b",
      note: "LinkedIn",
    },
  ],
} as const;

export const nav = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;
