"use client";

import { useEffect, useId, useRef, useState } from "react";

import { PlayToggle } from "@/components/ui/PlayToggle";
import { agentFlow, agentRoutes } from "@/content/agentFlow";

const indexOf = (id: string) => agentFlow.findIndex((s) => s.id === id);
const STEP_MS = 1900;

/**
 * The agent's request path: six stages, the same on the home page and in the
 * case study. Choose a kind of request to see the path it takes, or a stage
 * to see what it does. The bracket above the line is the router's fixed
 * reply, which goes straight to the output without calling a model.
 *
 * `compact` (home page) shows one line per stage and starts playing while it
 * is on stage; the case study shows the full explanation and waits for Play.
 * It never starts by itself under reduced motion.
 */
export function AgentFlow({ compact = false, active = true }: { compact?: boolean; active?: boolean }) {
  const [routeIndex, setRouteIndex] = useState(0);
  const [sel, setSel] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [live, setLive] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  const route = agentRoutes[routeIndex];
  const path = route.path.map(indexOf);
  const bypass = !route.path.includes("model");
  const at = path.indexOf(sel);
  // The marker rides the bracket when it steps from the router to the output.
  const onBracket = bypass && sel === path[path.length - 1];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setLive(e.isIntersecting);
      if (e.isIntersecting && compact && !started.current) {
        started.current = true;
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [compact]);

  // Advance along the chosen path, only while it can be seen.
  useEffect(() => {
    if (!playing || !live || !active) return;
    const stops = agentRoutes[routeIndex].path.map(indexOf);
    const t = window.setInterval(
      () => setSel((v) => stops[(stops.indexOf(v) + 1) % stops.length]),
      STEP_MS,
    );
    return () => window.clearInterval(t);
  }, [playing, live, active, routeIndex]);

  const choose = (k: number) => {
    setPlaying(false);
    setSel(k);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const last = agentFlow.length - 1;
    const to =
      e.key === "ArrowRight" || e.key === "ArrowDown" ? Math.min(last, sel + 1)
      : e.key === "ArrowLeft" || e.key === "ArrowUp" ? Math.max(0, sel - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (to === null) return;
    e.preventDefault();
    choose(to);
    tabs.current[to]?.focus();
  };

  return (
    <div ref={root} className="agent-flow relative rounded-[3px] border border-line bg-ink-2">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mute md:px-6">
        <span>request path · working prototype, not deployed</span>
        <PlayToggle playing={playing} onToggle={() => setPlaying((p) => !p)} label="the request path" />
      </div>

      {/* Which request to follow */}
      <div className="border-b border-line px-4 py-4 md:px-6">
        <div role="group" aria-label="Follow a request" className="flex flex-wrap gap-2">
          {agentRoutes.map((r, i) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={i === routeIndex}
              onClick={() => {
                setRouteIndex(i);
                setSel(0);
              }}
              className={`min-h-9 rounded-full border px-3.5 font-mono text-[11px] transition-colors max-md:min-h-11 ${
                i === routeIndex ? "border-lime bg-lime text-ink" : "border-line-strong text-ivory-2 hover:border-ivory/60"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-ivory-2 max-md:min-h-[4.2rem]">
          <span className="font-mono text-[12px] text-ivory">
            <span aria-hidden className="text-lime">→ </span>&ldquo;{route.message}&rdquo;
          </span>{" "}
          {route.note}
        </p>
      </div>

      <div className={compact ? "px-4 py-5 md:px-6" : "px-4 py-6 md:p-8"}>
        <div
          role="tablist"
          aria-label="The six stages"
          onKeyDown={onKey}
          className="relative grid auto-rows-fr grid-cols-1 pr-6 md:grid-cols-6 md:gap-1 md:pt-9 md:pr-0"
        >
          {/* The router's side path: a bracket over the line (beside it on phones). */}
          <span
            aria-hidden
            className={`pointer-events-none absolute right-0 bottom-[8.33%] top-[25%] w-5 rounded-r-[3px] border border-l-0 transition-colors duration-500 md:hidden ${bypass ? "border-ember" : "border-dashed border-line-strong"}`}
          />
          <span
            aria-hidden
            className={`pointer-events-none absolute left-1/4 right-[8.33%] top-2 hidden h-7 rounded-t-[3px] border border-b-0 transition-colors duration-500 md:block ${bypass ? "border-ember" : "border-dashed border-line-strong"}`}
          >
            <span className={`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-ink-2 px-3 font-mono text-[10px] transition-colors duration-500 ${bypass ? "text-ember" : "text-mute"}`}>
              fixed reply, no model
            </span>
          </span>

          {/* The line, the part travelled, and the request itself. */}
          <span aria-hidden className="pointer-events-none absolute left-[8.33%] right-[8.33%] top-[55px] hidden h-px bg-line-strong md:block" />
          <span
            aria-hidden
            style={{ width: `${(onBracket ? 1 : sel) * 16.667}%` }}
            className="pointer-events-none absolute left-[8.33%] top-[55px] hidden h-px bg-lime/70 transition-[width] duration-700 ease-[var(--ease-in-out-quart)] md:block"
          />
          <span
            key={onBracket ? "bracket" : "line"}
            aria-hidden
            style={{ left: `${8.333 + sel * 16.667}%` }}
            className={`pointer-events-none absolute top-[55px] hidden size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_14px_color-mix(in_oklab,var(--color-lime)_80%,transparent)] transition-[left] duration-700 ease-[var(--ease-in-out-quart)] md:block ${onBracket ? "flow-bracket-ride" : ""}`}
          />
          <span aria-hidden className="pointer-events-none absolute bottom-[8.33%] left-[19px] top-[8.33%] w-px bg-line-strong md:hidden" />

          {agentFlow.map((s, k) => {
            const on = k === sel;
            const inPath = path.includes(k);
            const done = inPath && at >= 0 && path.indexOf(k) < at;
            const branching = route.branchAt === s.id;
            return (
              <button
                key={s.id}
                ref={(el) => {
                  tabs.current[k] = el;
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${s.id}`}
                aria-selected={on}
                aria-controls={`${uid}-panel-${s.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => choose(k)}
                className="group relative flex min-w-0 cursor-pointer items-center gap-3 rounded-[2px] py-1.5 text-left outline-offset-4 md:flex-col md:py-0 md:text-center"
              >
                <span
                  className={`relative z-10 grid size-10 shrink-0 place-items-center rounded-full border font-mono text-[11px] transition-[background-color,border-color,color,box-shadow] duration-500 ${
                    on
                      ? "border-lime bg-lime text-ink shadow-[0_0_0_6px_color-mix(in_oklab,var(--color-lime)_16%,transparent)]"
                      : done
                        ? "border-lime/60 bg-ink-2 text-lime"
                        : `bg-ink-2 text-mute group-hover:border-ivory/60 group-hover:text-ivory ${inPath ? "border-line-strong" : "border-dashed border-line-strong"}`
                  }`}
                >
                  {String(k + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className={`block font-mono text-[10px] uppercase tracking-[0.12em] transition-colors md:mt-2.5 ${on ? "text-lime" : "text-ivory-2"}`}>
                    {s.name}
                  </span>
                  <span className={`mt-1 block text-[12.5px] leading-snug transition-colors ${on ? "text-ivory" : "text-mute"}`}>
                    {inPath ? s.short : "Not reached"}
                  </span>
                  {s.id === "model" && (
                    <span
                      className={`mt-1.5 inline-block rounded-full border px-2 py-0.5 font-mono text-[9.5px] transition-colors duration-500 ${
                        branching ? "border-ember bg-ember/10 text-ember" : "border-line-strong text-mute"
                      } ${inPath ? "" : "invisible max-md:hidden"}`}
                    >
                      <span aria-hidden>↳ </span>fallback
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Every panel shares one grid cell, so the height never jumps. */}
        <div className={`grid border-t border-line ${compact ? "mt-5 pt-4" : "mt-8 pt-7"}`}>
          {agentFlow.map((s, k) => (
            <div
              key={s.id}
              id={`${uid}-panel-${s.id}`}
              role="tabpanel"
              aria-labelledby={`${uid}-tab-${s.id}`}
              tabIndex={k === sel ? 0 : -1}
              className={`col-start-1 row-start-1 outline-offset-4 ${k === sel ? "flow-panel" : "invisible"}`}
            >
              <div className={compact ? "" : "grid gap-6 md:grid-cols-12 md:gap-8"}>
                <div className="md:col-span-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">
                    Stage {String(k + 1).padStart(2, "0")} of 06 · {s.name}
                    {!path.includes(k) && <span className="text-ember"> · not reached on this path</span>}
                  </p>
                  <p className={compact ? "mt-2 text-[14px] leading-relaxed text-ivory" : "mt-3 text-base leading-relaxed text-ivory md:text-lg"}>
                    {compact ? s.brief : s.role}
                  </p>
                  {!compact && (
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                      {s.tech.map((t) => (
                        <li key={t} className="rounded-full border border-line-strong px-3 py-1 font-mono text-[11px] text-ivory-2">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {!compact && (
                  <div className="md:col-span-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">Guards against</p>
                    <p className="mt-3 border-l border-lime/50 pl-4 text-sm leading-relaxed text-ivory-2">{s.guards}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
