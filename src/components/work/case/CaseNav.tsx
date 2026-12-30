import Link from "next/link";

import { projects, type Project } from "@/content/projects";

const N = projects.length;
const at = (i: number) => projects[(i + N) % N];
/** Later projects slide in from the right, earlier ones from the left. */
const toward = (from: number, to: number) => [to > from ? "nav-forward" : "nav-back"];

/**
 * Sits under the site header for the whole case study: which project this
 * is, where it falls among the others, and the way to any of them. A hairline
 * along its edge shows how far down the page the reader is.
 */
export function CaseBar({ project }: { project: Project }) {
  const i = projects.indexOf(project);
  return (
    <nav
      aria-label="Case studies"
      className="case-bar sticky top-[var(--nav-h)] z-40 border-b border-line bg-ink/90 backdrop-blur-xl"
    >
      <div className="container-x flex h-12 items-center gap-4 lg:gap-8">
        <Link
          href={`/#project-${project.slug}`}
          transitionTypes={["nav-back"]}
          className="-ml-2 flex h-12 shrink-0 items-center px-2 font-mono text-[11px] text-ivory-2 outline-offset-[-3px] hover:text-lime"
        >
          <span aria-hidden>←&nbsp;</span>
          <span className="max-sm:hidden">All projects</span>
          <span className="sm:hidden">All</span>
        </Link>

        {/* Narrower screens: where you are. */}
        <p className="min-w-0 flex-1 truncate text-center font-mono text-[11px] text-ivory xl:hidden">
          <span className="text-lime">{project.index}</span>
          <span className="text-mute"> / {String(N).padStart(2, "0")}</span>
          <span className="max-[359px]:hidden">&ensp;{project.shortTitle}</span>
        </p>

        {/* Wide screens: every project. */}
        <ol className="hidden min-w-0 flex-1 justify-center gap-1 xl:flex">
          {projects.map((p, k) => (
            <li key={p.slug}>
              <Link
                href={`/work/${p.slug}`}
                transitionTypes={toward(i, k)}
                aria-current={k === i ? "page" : undefined}
                className={`relative flex h-12 items-center gap-2 px-3 font-mono text-[11px] outline-offset-[-3px] transition-colors ${
                  k === i ? "text-ivory" : "text-mute hover:text-ivory"
                }`}
              >
                <span className={k === i ? "text-lime" : ""}>{p.index}</span>
                {p.shortTitle}
                {k === i && <span aria-hidden className="absolute inset-x-3 bottom-2 h-px bg-lime" />}
              </Link>
            </li>
          ))}
        </ol>

        <div className="-mr-2 flex shrink-0">
          <Step to={at(i - 1)} label="Previous project" type="nav-back">
            ←
          </Step>
          <Step to={at(i + 1)} label="Next project" type="nav-forward">
            →
          </Step>
        </div>
      </div>
      <span aria-hidden className="case-progress absolute inset-x-0 -bottom-px h-px origin-left bg-lime" />
    </nav>
  );
}

function Step({ to, label, type, children }: { to: Project; label: string; type: string; children: React.ReactNode }) {
  return (
    <Link
      href={`/work/${to.slug}`}
      transitionTypes={[type]}
      aria-label={`${label}: ${to.title}`}
      title={to.title}
      className="grid size-11 place-items-center text-ivory-2 outline-offset-[-3px] transition-colors hover:text-lime"
    >
      <span aria-hidden>{children}</span>
    </Link>
  );
}

/** The end of a case study: on to the next, back to the last, or any other. */
export function CaseEnd({ project }: { project: Project }) {
  const i = projects.indexOf(project);
  const prev = at(i - 1);
  const next = at(i + 1);
  return (
    <nav aria-label="Continue to another project" className="mt-[var(--block-y)] border-t border-line">
      <div className="container-x">
        <Link
          href={`/work/${next.slug}`}
          prefetch
          transitionTypes={["nav-forward"]}
          data-cursor="Next"
          className="group flex items-end justify-between gap-6 py-14 md:py-20"
        >
          <span className="min-w-0">
            <span className="eyebrow block">
              Next project · <span className="text-lime">{next.index}</span> of {String(N).padStart(2, "0")}
            </span>
            <span className="mt-4 block font-display text-[clamp(2.4rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.035em] transition-colors duration-500 group-hover:text-lime">
              {next.title}
            </span>
            <span className="mt-5 block max-w-[38rem] leading-relaxed text-ivory-2">{next.pitch}</span>
          </span>
          <span
            aria-hidden
            className="grid size-14 shrink-0 place-items-center rounded-full border border-line-strong text-xl transition-all duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-ink md:size-20"
          >
            →
          </span>
        </Link>

        <ol className="grid border-t border-line lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]" style={{ "--n": N } as React.CSSProperties}>
          {projects.map((p, k) => (
            <li key={p.slug} className="border-line max-lg:border-b lg:not-first:border-l">
              {k === i ? (
                <p aria-current="page" className="flex min-h-14 items-center gap-3 text-sm text-mute lg:h-full lg:flex-col lg:items-start lg:gap-2 lg:px-4 lg:py-6">
                  <span className="font-mono text-[11px] text-lime">{p.index}</span>
                  <span className="text-ivory">{p.shortTitle}</span>
                  <span className="font-mono text-[10.5px] max-lg:ml-auto">You are here</span>
                </p>
              ) : (
                <Link
                  href={`/work/${p.slug}`}
                  transitionTypes={toward(i, k)}
                  className="flex min-h-14 items-center gap-3 text-sm text-ivory-2 outline-offset-[-3px] transition-colors hover:text-lime lg:h-full lg:flex-col lg:items-start lg:gap-2 lg:px-4 lg:py-6"
                >
                  <span className="font-mono text-[11px] text-mute">{p.index}</span>
                  {p.shortTitle}
                  <span aria-hidden className="max-lg:ml-auto lg:hidden">→</span>
                </Link>
              )}
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center justify-between gap-x-8 border-line py-6 text-sm lg:border-t">
          <Link href={`/work/${prev.slug}`} transitionTypes={["nav-back"]} className="flex min-h-11 items-center gap-3 text-ivory-2 hover:text-lime">
            <span aria-hidden>←</span>
            <span>
              Previous<span className="max-sm:sr-only"> project</span>: {prev.shortTitle}
            </span>
          </Link>
          <Link href={`/#project-${project.slug}`} transitionTypes={["nav-back"]} className="flex min-h-11 items-center text-ivory-2 hover:text-lime">
            All projects
          </Link>
        </div>
      </div>
    </nav>
  );
}
