"use client";

import { useEffect, useRef, useState } from "react";

import { PlayToggle } from "@/components/ui/PlayToggle";

/**
 * A request traced through the Habit Tracker's real middleware chain
 * (internal/server/server.go): logging, panic recovery, Go's cross-origin
 * protection, the method-pattern mux, session auth, the handler and its SQL.
 * Four scenarios show where a request ends and what it returns.
 */
type Span = { name: string; file: string; note: string; depth: number };

const spans: Span[] = [
  { name: "LogRequests", file: "httpx/middleware.go", note: "method, path, status, duration", depth: 0 },
  { name: "Recover", file: "httpx/middleware.go", note: "a panic becomes a 500", depth: 1 },
  { name: "CrossOriginProtection", file: "net/http", note: "cross-origin writes rejected", depth: 2 },
  { name: "ServeMux", file: "net/http", note: "PUT /api/habits/{id}/completions/{date}", depth: 3 },
  { name: "RequireAuth", file: "auth/middleware.go", note: "cookie → SHA-256 → sessions row", depth: 4 },
  { name: "MarkComplete", file: "habit/tracking_handler.go", note: "no future dates, at most 7 days back", depth: 5 },
  { name: "INSERT … ON CONFLICT DO NOTHING", file: "PRIMARY KEY (habit_id, completed_on)", note: "idempotent by design", depth: 6 },
];

type Scenario = {
  id: string;
  label: string;
  request: string;
  /** Index of the last span reached. */
  stop: number;
  status: string;
  tone: "ok" | "stop";
  result: string;
};

const scenarios: Scenario[] = [
  {
    id: "first",
    label: "Check in",
    request: "PUT /api/habits/42/completions/2026-11-12",
    stop: 6,
    status: "201 Created",
    tone: "ok",
    result: "A new completion row; today's streak counts it.",
  },
  {
    id: "again",
    label: "Same check-in again",
    request: "PUT /api/habits/42/completions/2026-11-12",
    stop: 6,
    status: "200 OK",
    tone: "ok",
    result: "The row already exists: nothing is written twice.",
  },
  {
    id: "cross",
    label: "Cross-origin write",
    request: "PUT …/completions/2026-11-12  Origin: evil.example",
    stop: 2,
    status: "403 Forbidden",
    tone: "stop",
    result: "“cross-origin request rejected”, before routing.",
  },
  {
    id: "anon",
    label: "No session",
    request: "PUT …/completions/2026-11-12  (no cookie)",
    stop: 4,
    status: "401 Unauthorized",
    tone: "stop",
    result: "No valid session: the handler never runs.",
  },
];

/** `auto` (home page) plays through the cases while on stage, until paused. */
export function HabitTrace({ auto = false, active = true }: { auto?: boolean; active?: boolean }) {
  const [k, setK] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const started = useRef(false);
  const s = scenarios[k];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setLive(e.isIntersecting);
      if (e.isIntersecting && auto && !started.current) {
        started.current = true;
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [auto]);

  useEffect(() => {
    if (!playing || !live || !active) return;
    const t = window.setInterval(() => setK((v) => (v + 1) % scenarios.length), 3200);
    return () => window.clearInterval(t);
  }, [playing, live, active]);

  const choose = (n: number) => {
    setPlaying(false);
    setK(n);
  };

  return (
    <div ref={root} className="overflow-hidden rounded-[3px] border border-line bg-ink-2 font-mono">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2 text-[10px] uppercase tracking-[0.14em] text-mute md:px-5">
        <span>request trace · habit tracker api</span>
        <PlayToggle playing={playing} onToggle={() => setPlaying((p) => !p)} label="the request trace" />
      </div>

      <div role="radiogroup" aria-label="Example request" className="flex flex-wrap gap-2 border-b border-line px-4 py-3.5 md:px-5">
          {scenarios.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={i === k}
              onClick={() => choose(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                  e.preventDefault();
                  const n = (k + 1) % scenarios.length;
                  choose(n);
                  (e.currentTarget.parentElement?.children[n] as HTMLElement)?.focus();
                } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                  e.preventDefault();
                  const n = (k - 1 + scenarios.length) % scenarios.length;
                  choose(n);
                  (e.currentTarget.parentElement?.children[n] as HTMLElement)?.focus();
                }
              }}
              tabIndex={i === k ? 0 : -1}
              className={`rounded-full border min-h-9 px-3 text-[11px] transition-colors max-md:min-h-11 ${
                i === k ? "border-lime bg-lime text-ink" : "border-line-strong text-ivory-2 hover:border-ivory/60"
              }`}
            >
              {x.label}
            </button>
          ))}
      </div>

      <div className={auto ? "px-4 py-4 md:px-5" : "px-4 py-5 md:px-6"}>
        <p className="truncate text-[11.5px] text-ivory">
          <span className="text-lime">→</span> {s.request}
        </p>
        <ol className="mt-4 space-y-1.5" aria-label="Spans">
          {spans.map((sp, i) => {
            const reached = i <= s.stop;
            const stopped = s.tone === "stop" && i === s.stop;
            return (
              <li
                key={sp.name}
                className="trace-span relative"
                style={{ paddingLeft: `${sp.depth * (auto ? 10 : 14)}px`, "--i": i } as React.CSSProperties}
                data-reached={reached ? "" : undefined}
              >
                <div
                  className={`flex items-baseline justify-between gap-3 rounded-[2px] border-l-2 px-3 py-1.5 transition-[background-color,border-color,opacity] duration-500 ${
                    stopped
                      ? "border-ember bg-ember/10"
                      : reached
                        ? "border-lime bg-lime/[0.07]"
                        : "border-line opacity-35"
                  }`}
                >
                  <span className="min-w-0 truncate text-[11px] text-ivory">{sp.name}</span>
                  <span className="shrink-0 truncate text-[10px] text-mute max-sm:hidden">
                    {stopped ? s.status : reached ? sp.note : "not reached"}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 flex items-start gap-2 border-t max-sm:min-h-[3.4rem] border-line pt-3 text-[11px] leading-relaxed text-ivory-2">
          <span className={s.tone === "ok" ? "text-lime" : "text-ember"}>←</span>
          <span>
            <span className="text-ivory">{s.status}</span> · {s.result}
          </span>
        </p>
      </div>
      {!playing && (
        <p aria-live="polite" className="sr-only">
          {s.label}: ends at {spans[s.stop].name}, {s.status}. {s.result}
        </p>
      )}
    </div>
  );
}
