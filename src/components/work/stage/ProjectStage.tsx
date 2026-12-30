"use client";

import Link from "next/link";
import { ViewTransition, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { liveLink, projects, type Project } from "@/content/projects";
import { ProjectPreview } from "@/components/work/preview/ProjectPreview";

const N = projects.length;
const PER = 78; // vh of scroll each project holds the stage
const HASH = /^#project-(.+)$/;

/**
 * Wide screens: a pinned stage. Scrolling hands the stage from one project to
 * the next; the rail, the arrows, the arrow keys and a sideways swipe jump
 * straight to one. While the stage is pinned a jump moves the scroll position
 * instantly, so only the wipe is seen and the projects in between never
 * flash past. The scroll position is the single source of truth for what is
 * on stage, however fast the visitor moves.
 *
 * Every project stays in the document: tabbing into one brings it on stage.
 */
export function ProjectStage() {
  const track = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState({ k: 0, dir: 0 });
  const [near, setNear] = useState(false);
  const [said, setSaid] = useState("");
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const touch = useRef<{ x: number; y: number } | null>(null);
  /** Set while a smooth scroll is on its way to a project. */
  const heading = useRef<number | null>(null);
  const active = stage.k;

  const put = useCallback(
    (k: number) => setStage((s) => (s.k === k ? s : { k, dir: k > s.k ? 1 : -1 })),
    [],
  );

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      if (!el.offsetHeight) return;
      const r = el.getBoundingClientRect();
      const range = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(0.9999, Math.max(0, -r.top / range)) * N;
      // The rail reads this directly; only a change of project re-renders.
      el.style.setProperty("--p", p.toFixed(4));
      const k = Math.floor(p);
      if (heading.current !== null) {
        if (k !== heading.current) return;
        heading.current = null;
      }
      put(k);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    // The visitor takes over, or the scroll has ended: follow the page again.
    const release = () => {
      heading.current = null;
      onScroll();
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchstart", release, { passive: true });
    document.addEventListener("scrollend", release);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchstart", release);
      document.removeEventListener("scrollend", release);
    };
  }, [put]);

  // Build the previews, and fetch their first views, just before the stage
  // arrives. On phones the stage is never shown, so this never runs.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /** Bring project k on stage by scrolling to the middle of its hold. */
  const show = useCallback(
    (k: number, instant = false) => {
      const el = track.current;
      if (!el?.offsetHeight) return;
      const r = el.getBoundingClientRect();
      const range = el.offsetHeight - window.innerHeight;
      const pinned = r.top <= 1 && r.bottom >= window.innerHeight - 1;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const smooth = !instant && !pinned && !reduce;
      heading.current = smooth ? k : null;
      put(k);
      window.scrollTo({
        top: r.top + window.scrollY + ((k + 0.5) / N) * range,
        behavior: smooth ? "smooth" : "instant",
      });
    },
    [put],
  );

  // Coming back from a case study (/#project-…) lands on that project. The
  // hash is then dropped, so Back and refresh restore the scroll position.
  useLayoutEffect(() => {
    const land = () => {
      const slug = window.location.hash.match(HASH)?.[1];
      const k = projects.findIndex((p) => p.slug === slug);
      if (k < 0 || !track.current?.offsetHeight) return;
      show(k, true);
      window.history.replaceState(window.history.state, "", window.location.pathname);
    };
    land();
    window.addEventListener("hashchange", land);
    return () => window.removeEventListener("hashchange", land);
  }, [show]);

  /** A deliberate move by the visitor: announced, and clamped to the ends. */
  const go = (k: number) => {
    if (k < 0 || k >= N) return;
    show(k);
    setSaid(`Project ${k + 1} of ${N}: ${projects[k].title}`);
  };

  const onRailKey = (e: React.KeyboardEvent) => {
    const to =
      e.key === "ArrowRight" ? Math.min(N - 1, active + 1)
      : e.key === "ArrowLeft" ? Math.max(0, active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? N - 1
      : null;
    if (to === null) return;
    e.preventDefault();
    go(to);
    // Focus follows along the numbers, but stays put on the arrows.
    if (buttons.current.includes(e.target as HTMLButtonElement)) {
      buttons.current[to]?.focus({ preventScroll: true });
    }
  };

  const state = (k: number) => (k === active ? "on" : k < active ? "past" : "next");

  return (
    <div
      ref={track}
      className="project-stage relative hidden stage:block"
      style={{ height: `calc(100svh + ${N * PER}vh)` }}
    >
      <div
        className="sticky top-0 flex h-svh touch-pan-y flex-col overflow-hidden"
        onTouchStart={(e) => {
          // Sliders and swipeable strips keep their own gesture.
          const own = (e.target as Element).closest("input, [role=region]");
          touch.current = own ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          const from = touch.current;
          touch.current = null;
          if (!from) return;
          const dx = e.changedTouches[0].clientX - from.x;
          const dy = e.changedTouches[0].clientY - from.y;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) go(active + (dx < 0 ? 1 : -1));
        }}
      >
        <div className="container-x relative min-h-0 flex-1">
          {/* Rolling index */}
          <div
            aria-hidden
            className="stage-index absolute left-[var(--gutter)] top-[calc(var(--nav-h)+1.25rem)] flex font-display font-[300] leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_var(--color-line-strong)]"
          >
            <span>0</span>
            <span className="relative h-[1em] overflow-hidden">
              <span
                className="block transition-transform duration-[900ms] ease-[var(--ease-in-out-quart)]"
                style={{ transform: `translate3d(0, ${-active}em, 0)` }}
              >
                {projects.map((p) => (
                  <span key={p.slug} className="block h-[1em]">
                    {Number(p.index)}
                  </span>
                ))}
              </span>
            </span>
          </div>

          {projects.map((p, k) => (
            <article
              key={p.slug}
              aria-labelledby={`stage-${p.slug}`}
              data-state={state(k)}
              data-active={k === active ? "" : undefined}
              onFocus={() => k !== active && show(k, true)}
              className="stage-project absolute inset-x-[var(--gutter)] bottom-0 top-[var(--nav-h)] grid grid-cols-12 items-center gap-8 xl:gap-12"
            >
              <StageCopy project={p} />
              <div className="stage-visual col-span-7 min-w-0 xl:-mr-[calc(var(--gutter)*0.5)]">
                <div className="stage-visual-inner">
                  {near ? (
                    <ProjectPreview project={p} active={k === active} eager />
                  ) : (
                    <noscript>
                      <ProjectPreview project={p} active={k === active} />
                    </noscript>
                  )}
                </div>
              </div>
            </article>
          ))}

          {/* The edge of the wipe, drawn like a scan line. */}
          {stage.dir !== 0 && (
            <span
              key={active}
              aria-hidden
              data-dir={stage.dir}
              className="stage-scan pointer-events-none absolute right-0 h-px w-[58%] bg-lime"
            />
          )}
        </div>

        <p aria-live="polite" className="sr-only">
          {said}
        </p>

        {/* Rail */}
        <nav aria-label="Projects on stage" onKeyDown={onRailKey} className="relative border-t border-line">
          <div className="container-x flex items-stretch gap-6">
            <ol className="grid min-w-0 flex-1" style={{ gridTemplateColumns: `repeat(${N}, minmax(0, 1fr))` }}>
              {projects.map((p, k) => (
                <li key={p.slug} className="relative min-w-0">
                  <button
                    ref={(el) => {
                      buttons.current[k] = el;
                    }}
                    type="button"
                    data-cursor-free
                    onClick={() => go(k)}
                    aria-current={k === active ? "true" : undefined}
                    className={`flex h-16 w-full items-center gap-3 pr-2 text-left font-mono text-[11px] outline-offset-[-3px] transition-colors duration-300 ${
                      k === active ? "text-ivory" : "text-mute hover:text-ivory"
                    }`}
                  >
                    <span className={k === active ? "text-lime" : ""}>{p.index}</span>
                    <span className="truncate">{p.shortTitle}</span>
                  </button>
                  {/* How far through this project's hold the page is. */}
                  <span aria-hidden className="absolute inset-x-0 -top-px h-px overflow-hidden">
                    <span
                      className="block h-full origin-left bg-lime"
                      style={{ transform: `scaleX(clamp(0, var(--p, 0) - ${k}, 1))` }}
                    />
                  </span>
                </li>
              ))}
            </ol>
            <div className="flex shrink-0 items-center gap-2">
              <p aria-hidden className="mr-2 font-mono text-[11px] tabular-nums text-mute max-xl:hidden">
                <span className="text-ivory">{projects[active].index}</span> / {String(N).padStart(2, "0")}
              </p>
              <StepButton label="Previous project" off={active === 0} onClick={() => go(active - 1)}>
                ←
              </StepButton>
              <StepButton label="Next project" off={active === N - 1} onClick={() => go(active + 1)}>
                →
              </StepButton>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}

/** Stays focusable at the ends (aria-disabled), so keyboard focus isn't lost. */
function StepButton({
  label,
  off,
  onClick,
  children,
}: {
  label: string;
  off: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={off || undefined}
      onClick={onClick}
      className={`grid size-10 place-items-center rounded-full border border-line-strong transition-colors duration-300 ${
        off ? "text-mute opacity-40" : "hover:border-lime hover:text-lime"
      }`}
    >
      <span aria-hidden>{children}</span>
    </button>
  );
}

function StageCopy({ project: p }: { project: Project }) {
  const href = `/work/${p.slug}`;
  const live = liveLink(p);
  return (
    <div className="stage-copy col-span-5 flex h-full flex-col justify-end pb-[clamp(1.25rem,5svh,3.5rem)]">
      <p className="flex items-center gap-4 font-mono text-[11px] text-mute">
        <span aria-hidden className="h-px w-10 shrink-0 bg-lime" />
        {p.category}
      </p>
      <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
        <h3
          id={`stage-${p.slug}`}
          className="mt-4 w-fit font-display text-[clamp(2.2rem,min(4.2vw,7.4svh),4.4rem)] font-[400] leading-[0.96] tracking-[-0.03em]"
        >
          <Link href={href} prefetch data-cursor="View case" className="transition-colors duration-300 hover:text-lime">
            {p.title}
          </Link>
        </h3>
      </ViewTransition>
      <p className="mt-4 max-w-[31rem] text-[clamp(0.95rem,2svh,1.05rem)] leading-relaxed text-ivory-2">{p.pitch}</p>

      <dl className="mt-[clamp(1rem,3svh,1.75rem)] flex gap-x-6 border-t border-line pt-4">
        {p.metrics.slice(0, 3).map((m) => (
          <div key={m.label} className="flex min-w-0 flex-1 flex-col-reverse justify-end gap-1 first:flex-[1.3]">
            <dt className="text-xs leading-snug text-mute">{m.label}</dt>
            <dd
              className={`whitespace-nowrap font-display tracking-tight ${
                m.value.length > 8 ? "text-[1.35rem] leading-[1.9rem]" : "text-[1.9rem] leading-none"
              }`}
            >
              {m.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-[clamp(1rem,3svh,1.75rem)] flex items-center justify-between gap-6">
        <Link
          href={href}
          prefetch
          data-cursor="View case"
          className="group inline-flex shrink-0 items-center gap-4 whitespace-nowrap text-sm"
        >
          <span className="grid size-12 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
            <span aria-hidden className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5">
              →
            </span>
          </span>
          <span className="link-underline">
            Read the case study<span className="sr-only">: {p.title}</span>
          </span>
        </Link>
        <p className="text-right font-mono text-[10.5px] leading-relaxed text-mute">
          <span className="text-ivory-2">{p.period}</span>
          <br />
          {p.status}
          {live && (
            <>
              <br />
              <a
                href={live.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Open"
                className="link-underline mt-1 inline-block text-[11px] text-lime"
              >
                {live.label} ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
