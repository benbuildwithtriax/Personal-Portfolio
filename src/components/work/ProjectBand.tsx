import Link from "next/link";
import { ViewTransition } from "react";

import type { Project } from "@/content/projects";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectBand({ project, flip }: { project: Project; flip: boolean }) {
  const href = `/work/${project.slug}`;
  return (
    <article
      aria-labelledby={`band-${project.slug}`}
      className="relative border-t border-line py-20 md:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className={`min-w-0 lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
          <div data-reveal className="flex items-center gap-4 font-mono text-xs text-mute">
            <span className="text-lime">{project.index}</span>
            <span className="h-px w-10 bg-line-strong" />
            <span>{project.category}</span>
          </div>

          <ViewTransition name={`title-${project.slug}`} share="morph" default="none">
            <h3
              id={`band-${project.slug}`}
              data-reveal
              className="mt-6 w-fit font-display text-[clamp(2.4rem,4.6vw,4.25rem)] font-[400] leading-[0.98] tracking-[-0.03em]"
            >
              <Link href={href} prefetch className="transition-colors duration-300 hover:text-lime" data-cursor="View case">
                {project.title}
              </Link>
            </h3>
          </ViewTransition>

          <p data-reveal className="mt-6 max-w-[30rem] text-lg leading-relaxed text-ivory-2">
            {project.pitch}
          </p>

          <dl data-reveal className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-3">
            {project.metrics.slice(0, 3).map((m) => (
              <div key={m.label} className="flex flex-col-reverse gap-1">
                <dt className="text-xs leading-snug text-mute">{m.label}</dt>
                <dd className="font-display text-3xl tracking-tight">{m.value}</dd>
              </div>
            ))}
          </dl>

          <div data-reveal className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-mute">
            <span className="text-ivory-2">{project.period}</span>
            <span>{project.status}</span>
          </div>

          <Link
            href={href}
            prefetch
            data-reveal
            data-cursor="View case"
            className="group mt-10 inline-flex items-center gap-4 text-sm"
          >
            <span className="grid size-12 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
              <span aria-hidden className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5">→</span>
            </span>
            <span className="link-underline">
              Read the case study<span className="sr-only">: {project.title}</span>
            </span>
          </Link>
        </div>

        <div
          data-reveal
          className={`min-w-0 lg:col-span-7 ${flip ? "lg:order-1 lg:col-start-1 lg:row-start-1" : ""} lg:self-center`}
        >
          <ProjectVisual project={project} compact />
        </div>
      </div>
    </article>
  );
}
