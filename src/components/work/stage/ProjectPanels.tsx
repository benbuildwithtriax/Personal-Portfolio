import Link from "next/link";

import { liveLink, projects } from "@/content/projects";
import { InView } from "@/components/ui/InView";
import { ProjectPreview } from "@/components/work/preview/ProjectPreview";
import { PanelRail } from "./PanelRail";

/**
 * Phones and tablets: one full-width panel per project, visual first, sized
 * for a thumb, with an index that follows along. Each preview animates only
 * while it is on screen.
 */
export function ProjectPanels() {
  return (
    <div className="stage:hidden">
      <PanelRail />
      <ol className="container-x">
        {projects.map((p) => {
          const href = `/work/${p.slug}`;
          const live = liveLink(p);
          return (
            <li
              key={p.slug}
              id={`project-${p.slug}`}
              className="scroll-mt-8 border-line py-12 not-first:border-t sm:py-16"
            >
              <article aria-labelledby={`panel-${p.slug}`}>
                <div className="flex items-end justify-between gap-6">
                  <span
                    aria-hidden
                    className="font-display text-[4.5rem] font-[300] leading-[0.8] tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_var(--color-line-strong)]"
                  >
                    {p.index}
                  </span>
                  <p className="max-w-[14rem] text-right font-mono text-[10.5px] leading-relaxed text-mute">{p.category}</p>
                </div>

                <InView className="mt-8" margin="-15% 0px">
                  <ProjectPreview project={p} />
                </InView>

                <h3 id={`panel-${p.slug}`} className="mt-10 font-display text-[clamp(2.2rem,8.5vw,3.4rem)] font-[400] leading-[0.98] tracking-[-0.03em]">
                  <Link href={href}>{p.title}</Link>
                </h3>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-ivory-2">{p.pitch}</p>

                <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-5 sm:grid-cols-3">
                  {p.metrics.slice(0, 3).map((m) => (
                    <div key={m.label} className="flex flex-col-reverse gap-1">
                      <dt className="text-xs leading-snug text-mute">{m.label}</dt>
                      <dd className="font-display whitespace-nowrap text-[clamp(1.35rem,6vw,1.75rem)] leading-none tracking-tight">{m.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 font-mono text-[10.5px] leading-relaxed text-mute">
                  <span className="text-ivory-2">{p.period}</span> · {p.status}
                </p>

                <Link
                  href={href}
                  className="mt-7 flex items-center justify-between rounded-full border border-line-strong px-6 py-4 text-sm transition-colors duration-300 active:bg-lime active:text-ink"
                >
                  Read the case study<span className="sr-only">: {p.title}</span>
                  <span aria-hidden>→</span>
                </Link>
                {live && (
                  <a
                    href={live.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex min-h-12 items-center justify-between px-6 font-mono text-[11px] text-lime"
                  >
                    <span>
                      {live.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                    <span aria-hidden>↗</span>
                  </a>
                )}
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
