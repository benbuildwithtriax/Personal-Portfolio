"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { journey, type Milestone } from "@/content/journey";
import { getProject } from "@/content/projects";

const ROW = 30; // px per row in the graph
const MAIN = 12; // x of the main line
const LANE = 34; // x of the branch lane

/** Which chapter of the story a milestone belongs to. */
function chapter(m: Milestone, i: number) {
  if (i === 0) return "Chemistry";
  if (m.kind === "study") return "Computer science";
  return "Software, shipped";
}

/**
 * The engineering journey as a commit graph. On wide screens the graph and a
 * preview of the current milestone stay in view while the log scrolls past;
 * the milestone being read is lit, and its preview shows the real project.
 * Selecting a row in the graph scrolls to that entry.
 */
export function JourneyLog() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (k: number) => {
    const el = items.current[k];
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    el.querySelector<HTMLElement>("a, [tabindex]")?.focus({ preventScroll: true });
  };

  const m = journey[active];

  return (
    <div className="mt-[calc(var(--block-y)*0.7)] grid gap-12 lg:grid-cols-12 lg:gap-10">
      {/* Graph + preview (wide screens) */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-[calc(var(--nav-h)+2rem)]">
          <div className="rounded-[3px] border border-line bg-ink-2 p-5">
            <p className="flex justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
              <span>git log --graph --oneline</span>
              <span className="text-lime">{chapter(m, active)}</span>
            </p>
            <ol className="relative mt-4" aria-label="Commit graph">
              <svg aria-hidden width={LANE + 12} height={journey.length * ROW} className="absolute left-0 top-0 overflow-visible">
                <line x1={MAIN} y1={ROW / 2} x2={MAIN} y2={journey.length * ROW - ROW / 2} className="stroke-line-strong" strokeWidth={1.25} />
                <line
                  x1={MAIN}
                  y1={ROW / 2}
                  x2={MAIN}
                  y2={active * ROW + ROW / 2}
                  className="stroke-lime transition-all duration-700 ease-[var(--ease-in-out-quart)]"
                  strokeWidth={1.25}
                />
                {journey.map((j, k) => {
                  const y = k * ROW + ROW / 2;
                  const branch = j.kind === "project";
                  const on = k === active;
                  const past = k < active;
                  const stroke = on ? "stroke-lime" : past ? "stroke-lime/50" : "stroke-line-strong";
                  return (
                    <g key={k}>
                      {branch && (
                        <path
                          d={`M${MAIN} ${y - ROW * 0.55} C ${MAIN} ${y - 4}, ${LANE} ${y - 10}, ${LANE} ${y} C ${LANE} ${y + 10}, ${MAIN} ${y + 4}, ${MAIN} ${y + ROW * 0.55}`}
                          className={`fill-none transition-colors duration-500 ${stroke}`}
                          strokeWidth={1.25}
                        />
                      )}
                      <circle
                        cx={branch ? LANE : MAIN}
                        cy={y}
                        r={on ? 5 : 3.5}
                        className={`transition-all duration-500 ${
                          on ? "fill-lime stroke-lime" : j.kind === "work" ? "fill-lime/80 stroke-lime" : past ? "fill-ink-2 stroke-lime/70" : "fill-ink-2 stroke-ivory/50"
                        }`}
                        strokeWidth={1.25}
                      />
                    </g>
                  );
                })}
              </svg>
              {journey.map((j, k) => (
                <li key={k} style={{ height: ROW }} className="flex items-center" >
                  <button
                    type="button"
                    onClick={() => go(k)}
                    aria-current={k === active ? "step" : undefined}
                    className={`ml-[3.25rem] flex min-w-0 flex-1 items-center gap-3 rounded-sm px-2 py-1 text-left font-mono text-[11.5px] transition-colors ${
                      k === active ? "bg-lime/10 text-ivory" : "text-mute hover:text-ivory"
                    }`}
                  >
                    <span className={`w-[4.25rem] shrink-0 ${j.commit ? "text-lime" : k === active ? "text-ivory-2" : "text-mute"}`}>{j.commit ?? j.date.slice(-4)}</span>
                    <span className="truncate">{j.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <Preview key={active} m={m} />
        </div>
      </div>

      {/* The log */}
      <ol className="relative lg:col-span-6 lg:col-start-7">
        <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line lg:hidden" />
        {journey.map((j, k) => {
          const p = j.slug ? getProject(j.slug) : undefined;
          const thumb = p?.shots[0];
          return (
            <li
              key={`${j.date}-${j.title}`}
              ref={(el) => {
                items.current[k] = el;
              }}
              data-i={k}
              className={`relative pb-14 pl-8 transition-opacity duration-500 last:pb-0 lg:pl-0 ${k === active ? "" : "lg:[&_h3]:text-ivory-2"}`}
            >
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 size-[11px] rounded-full border-2 lg:hidden ${
                  j.kind === "work" ? "border-lime bg-lime" : j.kind === "project" ? "border-lime bg-ink" : "border-ivory/60 bg-ink"
                }`}
              />
              <p className="flex flex-wrap items-center gap-3 font-mono text-xs text-mute">
                <span>{j.date}</span>
                {j.commit && (
                  <code className="rounded-sm border border-line px-1.5 py-0.5 text-[11px] text-lime">{j.commit}</code>
                )}
                <span className="text-[10px] uppercase tracking-[0.14em]">{chapter(j, k)}</span>
              </p>
              <h3 className="mt-3 font-display text-[1.7rem] leading-[1.1] tracking-tight md:text-[2rem]">{j.title}</h3>
              <p className="mt-3 max-w-[34rem] leading-relaxed text-ivory-2">{j.body}</p>
              {thumb && (
                <div className="mt-5 overflow-hidden rounded-[3px] border border-line lg:hidden">
                  <Image src={thumb.src} alt="" sizes="92vw" placeholder="blur" className="aspect-[16/8] h-auto w-full object-cover object-top" />
                </div>
              )}
              {j.slug ? (
                <Link href={`/work/${j.slug}`} className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-mute transition-colors hover:text-lime" data-cursor="View case">
                  Case study<span className="sr-only">: {j.title}</span> <span aria-hidden>→</span>
                </Link>
              ) : j.href ? (
                <a href={j.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-mute transition-colors hover:text-lime">
                  View on GitHub<span className="sr-only"> (opens in a new tab)</span> <span aria-hidden>↗</span>
                </a>
              ) : null}
            </li>
          );
        })}
        <li className="relative pl-8 pt-14 lg:pl-0">
          <span aria-hidden className="absolute left-0 top-[3.85rem] size-[11px] rounded-full bg-lime motion-safe:animate-[pulse-dot_2s_ease-in-out_infinite] lg:hidden" />
          <p className="font-mono text-xs text-lime">HEAD</p>
          <p className="mt-2 font-display text-2xl italic text-ivory-2">Still building. Next commit pending.</p>
        </li>
      </ol>
    </div>
  );
}

/** What the current milestone looks like: the real project where there is one. */
function Preview({ m }: { m: Milestone }) {
  const p = m.slug ? getProject(m.slug) : undefined;
  const shot = p?.shots[0];
  return (
    <div className="journey-preview mt-4 overflow-hidden rounded-[3px] border border-line bg-ink-2">
      {shot ? (
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image src={shot.src} alt={shot.alt} sizes="34vw" placeholder="blur" className="h-full w-full object-cover object-top" />
        </div>
      ) : p ? (
        <dl className="grid grid-cols-2 gap-4 p-5">
          {p.metrics.slice(0, 2).map((x) => (
            <div key={x.label} className="flex flex-col-reverse gap-1">
              <dt className="text-xs text-mute">{x.label}</dt>
              <dd className="font-display text-3xl tracking-tight">{x.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="p-5 font-display text-xl italic leading-snug text-ivory-2">
          {m.kind === "study" ? m.body : m.title}
        </p>
      )}
      <p className="flex items-center justify-between border-t border-line px-5 py-3 font-mono text-[10.5px] text-mute">
        <span>{m.date}</span>
        {p ? <span className="text-ivory-2">{p.shortTitle}</span> : <span>{m.kind}</span>}
      </p>
    </div>
  );
}
