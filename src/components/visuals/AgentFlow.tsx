"use client";

import { useEffect, useId, useRef, useState } from "react";

import { agentFlow } from "@/content/agentFlow";

/**
 * The agent's request path as an explorable diagram.
 * - Interactive (case study): a tab list of six stages; arrow keys, Home and
 *   End move between them; the panel explains the selected stage.
 * - Compact (home page stage): decorative, cycling through the stages.
 * A marker shows where the request is on the line. The compact version only
 * advances while on screen, and not at all under reduced motion.
 */
export function AgentFlow({ compact = false, active = true }: { compact?: boolean; active?: boolean }) {
  const [sel, setSel] = useState(1);
  const [live, setLive] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const stage = agentFlow[sel];

  // Only animate while visible (and, on the home stage, while selected).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The compact diagram walks through the stages on its own.
  useEffect(() => {
    if (!compact || !live || !active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setSel((v) => (v + 1) % agentFlow.length), 1500);
    return () => window.clearInterval(t);
  }, [compact, live, active]);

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
    setSel(to);
    tabs.current[to]?.focus();
  };

  return (
    <div
      ref={root}
      aria-hidden={compact || undefined}
      className="agent-flow relative rounded-[3px] border border-line bg-ink-2"
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
        <span>request path · ai customer care agent</span>
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-lime motion-safe:animate-[pulse-dot_2s_ease-in-out_infinite]" />
          {compact ? "live diagram" : "select a stage"}
        </span>
      </div>

      <div className={compact ? "p-5 md:p-7" : "p-5 md:p-8"}>
        {/* The line: six stages, with the side paths below it. */}
        <div
          role={compact ? undefined : "tablist"}
          aria-label={compact ? undefined : "Stages of the request path"}
          aria-orientation={compact ? undefined : "horizontal"}
          onKeyDown={compact ? undefined : onKey}
          className="relative grid grid-cols-6 gap-1 max-md:grid-cols-1 max-md:gap-0"
        >
          {/* Track and travelling request (desktop: horizontal). */}
          <span aria-hidden className="pointer-events-none absolute left-[8.33%] right-[8.33%] top-[19px] hidden h-px bg-line-strong md:block" />
          <span
            aria-hidden
            style={{ left: `calc(${8.333 + sel * 16.667}% - 3.5px)` }}
            className="pointer-events-none absolute top-[16px] z-20 hidden size-[7px] rounded-full bg-lime shadow-[0_0_14px_color-mix(in_oklab,var(--color-lime)_80%,transparent)] transition-[left] duration-700 ease-[var(--ease-in-out-quart)] md:block"
          />
          {/* Progress along the track up to the selected stage. */}
          <span
            aria-hidden
            style={{ width: `${sel * 16.667}%` }}
            className="pointer-events-none absolute left-[8.33%] top-[19px] hidden h-px bg-lime/70 transition-[width] duration-700 ease-[var(--ease-in-out-quart)] md:block"
          />
          {/* Mobile: vertical track. */}
          <span aria-hidden className="pointer-events-none absolute bottom-5 left-[19px] top-5 w-px bg-line-strong md:hidden" />

          {agentFlow.map((s, k) => {
            const on = k === sel;
            const done = k < sel;
            const Tag = compact ? "div" : "button";
            return (
              <Tag
                key={s.id}
                ref={
                  compact
                    ? undefined
                    : (el: HTMLElement | null) => {
                        tabs.current[k] = el as HTMLButtonElement | null;
                      }
                }
                {...(compact
                  ? {}
                  : {
                      type: "button" as const,
                      role: "tab",
                      id: `${uid}-tab-${s.id}`,
                      "aria-selected": on,
                      "aria-controls": `${uid}-panel`,
                      tabIndex: on ? 0 : -1,
                      onClick: () => setSel(k),
                    })}
                className={`group relative flex min-w-0 gap-3 rounded-[2px] text-left outline-offset-4 max-md:items-center max-md:py-2 md:flex-col md:items-center md:text-center ${compact ? "" : "cursor-pointer"}`}
              >
                <span
                  className={`relative z-10 grid size-10 shrink-0 place-items-center rounded-full border font-mono text-[11px] transition-[background-color,border-color,color,box-shadow] duration-500 ${
                    on
                      ? "border-lime bg-lime text-ink shadow-[0_0_0_6px_color-mix(in_oklab,var(--color-lime)_16%,transparent)]"
                      : done
                        ? "border-lime/60 bg-ink-2 text-lime"
                        : "border-line-strong bg-ink-2 text-mute group-hover:border-ivory/60 group-hover:text-ivory"
                  }`}
                >
                  {String(k + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className={`block font-mono text-[10px] uppercase tracking-[0.16em] transition-colors md:mt-3 ${on ? "text-lime" : "text-mute"}`}>
                    {s.name}
                  </span>
                  <span className={`mt-1 block text-[13px] leading-snug transition-colors ${on ? "text-ivory" : "text-ivory-2"} ${compact ? "max-lg:hidden" : ""}`}>
                    {s.short}
                  </span>
                  {s.branch && (
                    <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-ember/50 px-2 py-0.5 font-mono text-[9.5px] text-ember">
                      <span aria-hidden>↳</span> {s.branch}
                    </span>
                  )}
                </span>
              </Tag>
            );
          })}
        </div>

        {!compact && (
          <div
            id={`${uid}-panel`}
            role="tabpanel"
            aria-labelledby={`${uid}-tab-${stage.id}`}
            tabIndex={0}
            className="mt-8 grid gap-6 border-t border-line pt-7 outline-offset-4 md:mt-10 md:grid-cols-12 md:gap-8"
          >
            <div key={stage.id} className="flow-panel md:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">
                Stage {String(sel + 1).padStart(2, "0")} · {stage.name}
              </p>
              <p className="mt-3 text-base leading-relaxed text-ivory md:text-lg">{stage.role}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                {stage.tech.map((t) => (
                  <li key={t} className="rounded-full border border-line-strong px-3 py-1 font-mono text-[11px] text-ivory-2">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div key={`${stage.id}-g`} className="flow-panel md:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">Guards against</p>
              <p className="mt-3 border-l border-lime/50 pl-4 text-sm leading-relaxed text-ivory-2">{stage.guards}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
