"use client";

import Link from "next/link";
import { ViewTransition, useCallback, useEffect, useRef, useState } from "react";

import { projects, type Project } from "@/content/projects";
import { StageVisual } from "./StageVisual";

const N = projects.length;
const PER = 78; // vh of scroll each project holds the stage

/**
 * Desktop: a pinned stage. As the page scrolls, each project takes the stage
 * in turn: its composition is wiped in, the index rolls over and the copy
 * settles. Every project's copy stays in the document and focusable; tabbing
 * to one brings it onto the stage. The rail at the bottom jumps between them.
 */
export function ProjectStage() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const range = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(0.9999, Math.max(0, -r.top / range));
      setProgress(p);
      setActive(Math.floor(p * N));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /** Scroll so project k holds the stage. */
  const show = useCallback((k: number, smooth = true) => {
    const el = track.current;
    if (!el) return;
    const range = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + ((k + 0.5) / N) * range;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: smooth && !reduce ? "smooth" : "auto" });
  }, []);

  const state = (k: number) => (k === active ? "on" : k < active ? "past" : "next");
  const within = progress * N - active; // 0..1 inside the current project

  return (
    <div
      ref={track}
      className="relative hidden lg:block"
      style={{ height: `calc(100svh + ${N * PER}vh)` }}
    >
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        <div className="container-x grid min-h-0 flex-1 grid-cols-12 items-center gap-10 pt-[calc(var(--nav-h)+1.5rem)]">
          {/* Copy */}
          <div className="relative col-span-5 h-[min(37rem,72svh)]">
            {/* Rolling index */}
            <div aria-hidden className="absolute -top-2 left-0 flex font-display text-[clamp(5rem,9vw,8.5rem)] font-[300] leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_var(--color-line-strong)]">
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
              <StageCopy key={p.slug} project={p} state={state(k)} onFocus={() => k !== active && show(k, false)} />
            ))}
          </div>

          {/* Composition */}
          <div className="relative col-span-7 h-[min(40rem,74svh)]">
            {projects.map((p, k) => (
              <div
                key={p.slug}
                data-state={state(k)}
                data-active={k === active ? "" : undefined}
                aria-hidden
                className="stage-visual absolute inset-0 grid place-items-center"
              >
                <div className="stage-visual-inner w-full">
                  <StageVisual project={p} active={k === active} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rail */}
        <nav aria-label="Projects on stage" className="relative border-t border-line">
          <ol className="container-x grid grid-cols-5">
            {projects.map((p, k) => (
              <li key={p.slug} className="relative">
                <button
                  type="button"
                  onClick={() => show(k)}
                  aria-current={k === active ? "true" : undefined}
                  className={`group flex w-full items-center gap-3 py-5 text-left font-mono text-[11px] transition-colors duration-300 ${
                    k === active ? "text-ivory" : "text-mute hover:text-ivory"
                  }`}
                >
                  <span className={k === active ? "text-lime" : ""}>{p.index}</span>
                  {p.shortTitle}
                </button>
                {/* Time on stage for the current project. */}
                <span aria-hidden className="absolute inset-x-0 -top-px h-px overflow-hidden">
                  <span
                    className="block h-full origin-left bg-lime"
                    style={{ transform: `scaleX(${k < active ? 1 : k === active ? within : 0})` }}
                  />
                </span>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}

function StageCopy({
  project: p,
  state,
  onFocus,
}: {
  project: Project;
  state: "on" | "past" | "next";
  onFocus: () => void;
}) {
  const href = `/work/${p.slug}`;
  return (
    <article
      aria-labelledby={`stage-${p.slug}`}
      data-state={state}
      onFocus={onFocus}
      className="stage-copy absolute inset-0 flex flex-col justify-end"
    >
      <p className="flex items-center gap-4 font-mono text-[11px] text-mute">
        <span className="h-px w-10 bg-lime" />
        {p.category}
      </p>
      <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
        <h3
          id={`stage-${p.slug}`}
          className="mt-5 w-fit font-display text-[clamp(2.6rem,4.4vw,4.4rem)] font-[400] leading-[0.96] tracking-[-0.03em]"
        >
          <Link href={href} prefetch data-cursor="View case" className="transition-colors duration-300 hover:text-lime">
            {p.title}
          </Link>
        </h3>
      </ViewTransition>
      <p className="mt-5 max-w-[31rem] text-[1.05rem] leading-relaxed text-ivory-2">{p.pitch}</p>

      <dl className="mt-7 grid grid-cols-3 gap-x-6 border-t border-line pt-5">
        {p.metrics.slice(0, 3).map((m) => (
          <div key={m.label} className="flex min-w-0 flex-col-reverse gap-1">
            <dt className="text-xs leading-snug text-mute">{m.label}</dt>
            <dd className="font-display text-[1.9rem] leading-none tracking-tight">{m.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-7 flex items-center justify-between gap-6">
        <Link href={href} prefetch data-cursor="View case" className="group inline-flex items-center gap-4 text-sm">
          <span className="grid size-12 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
            <span aria-hidden className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5">→</span>
          </span>
          <span className="link-underline">
            Read the case study<span className="sr-only">: {p.title}</span>
          </span>
        </Link>
        <p className="text-right font-mono text-[10.5px] leading-relaxed text-mute">
          <span className="text-ivory-2">{p.period}</span>
          <br />
          {p.status}
        </p>
      </div>
    </article>
  );
}
