import { notFound } from "next/navigation";

import { getProject, projects } from "@/content/projects";
import { renderOg, ogSize } from "@/lib/og";

export const alt = "Ben Okwulu: project case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return renderOg({
    eyebrow: `Case study ${project.index} · ${project.category}`,
    title: project.title,
    footer: project.period,
  });
}
