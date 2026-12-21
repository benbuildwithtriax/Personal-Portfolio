import type { MetadataRoute } from "next";

import { projects } from "@/content/projects";
import { site } from "@/content/site";

// Dates reflect when the content of each page last changed.
const updated = new Date("2026-12-21");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: updated, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${site.url}/work/${p.slug}`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
