"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import society from "@/content/society.generated.json";
import { PlayToggle } from "@/components/ui/PlayToggle";

/**
 * One real society from the Human Nature Simulator, seen at five days in its
 * first year: who is tied to whom, and how. The people, ties and figures are
 * the simulator's own, read from its save after founding a town from the
 * seed named here (scripts/capture-hns.mjs, scripts/build-society.mjs). Only
 * the positions are worked out for this page, and each person keeps theirs,
 * so what changes between days is the society and not the drawing.
 */
type Tie = [a: number, b: number, kind: number];
type Frame = (typeof society.frames)[number];

const { people, frames, kinds, width: W, height: H } = society;

/** The engine's nine kinds of tie, gathered into three readings. */
const groups = [
  { id: "chosen", label: "Friendship, mentorship", kinds: ["friendship", "mentorship", "partnership"], stroke: "var(--color-lime)" },
  { id: "close", label: "Kin, romance, family-like", kinds: ["kin", "romantic", "family"], stroke: "var(--color-ivory)" },
  { id: "against", label: "Rivalry, distrust, hostility", kinds: ["rivalry", "distrust", "hostility"], stroke: "var(--color-ember)" },
] as const;
const groupOf = kinds.map((k) => groups.findIndex((g) => (g.kinds as readonly string[]).includes(k)));
const kindLabel: Record<string, string> = {
  friendship: "Friendship",
  family: "Family-like bond",
  kin: "Kin",
  romantic: "Romantic",
  mentorship: "Mentorship",
  partnership: "Partnership",
  rivalry: "Rivalry",
  distrust: "Distrust",
  hostility: "Hostility",
};

const here = (i: number, day: number) => {
  const p = people[i] as { from: number; until?: number };
  return p.from <= day && (p.until === undefined || p.until > day);
};
const num = (n: number) => n.toLocaleString("en-GB");

/** `compact` (home page) drops the table of kinds; `auto` plays through the days while on stage. */
export function SocietyMap({
  compact = false,
  auto = false,
  active = true,
}: {
  compact?: boolean;
  auto?: boolean;
  active?: boolean;
}) {
  const [k, setK] = useState(frames.length - 1);
  const [who, setWho] = useState<number | null>(null);
  const [live, setLive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const started = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const frame: Frame = frames[k];
  const ties = frame.ties as Tie[];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setLive(e.isIntersecting);
      if (e.isIntersecting && auto && !started.current) {
        started.current = true;
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setK(0);
          setPlaying(true);
        }
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [auto]);

  useEffect(() => {
    if (!playing || !live || !active) return;
    // The last day is held longer: it is the one with the most to read.
    const t = window.setTimeout(() => setK((v) => (v + 1) % frames.length), k === frames.length - 1 ? 5200 : 2400);
    return () => window.clearTimeout(t);
  }, [playing, live, active, k]);

  const degree = useMemo(() => {
    const d = new Array<number>(people.length).fill(0);
    for (const [a, b] of ties) {
      d[a]++;
      d[b]++;
    }
    return d;
  }, [ties]);

  const mine = useMemo(() => {
    if (who === null) return null;
    const set = new Set<number>([who]);
    for (const [a, b] of ties) {
      if (a === who) set.add(b);
      if (b === who) set.add(a);
    }
    return set;
  }, [who, ties]);

  const choose = (n: number) => {
    setPlaying(false);
    setK(n);
  };
  const sum = (g: (typeof groups)[number]) =>
    frame.counts.reduce((t, c, i) => (g.kinds as readonly string[]).includes(kinds[i]) ? t + c : t, 0);

  const person = who !== null && here(who, frame.day) ? people[who] : null;
  const summary = `${society.town} on day ${frame.day}: ${frame.people} people, ${groups
    .map((g) => `${sum(g)} ties of ${g.label.toLowerCase()}`)
    .join(", ")}.`;

  return (
    <div ref={root} className="overflow-hidden rounded-[3px] border border-line bg-ink-2">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mute md:px-5">
        <span className="truncate">
          {society.town} · seed <span className="text-ivory-2">{society.seed}</span>
        </span>
        <PlayToggle playing={playing} onToggle={() => setPlaying((p) => !p)} label="the year in the town" className="shrink-0 motion-reduce:hidden" />
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Relationship map. ${summary}`}
        className={`block h-auto w-full touch-pan-y select-none ${compact ? "" : "max-h-[72svh]"}`}
        onPointerLeave={() => setWho(null)}
      >
        <g fill="none" strokeLinecap="round">
          {ties.map(([a, b, kind]) => {
            const g = groups[groupOf[kind]];
            const lit = mine ? a === who || b === who : true;
            return (
              <line
                key={`${a}-${b}-${kind}`}
                x1={people[a].x}
                y1={people[a].y}
                x2={people[b].x}
                y2={people[b].y}
                stroke={g.stroke}
                strokeWidth={lit && mine ? 1.8 : 1}
                strokeDasharray={g.id === "against" ? "3 5" : undefined}
                opacity={mine ? (lit ? 0.95 : 0.05) : g.id === "close" ? 0.55 : 0.4}
              />
            );
          })}
        </g>
        <g>
          {people.map((p, i) => {
            if (!here(i, frame.day)) return null;
            const r = 3.2 + Math.min(5.5, Math.sqrt(degree[i]) * 1.15);
            const lit = mine ? mine.has(i) : true;
            return (
              <g key={i} opacity={lit ? 1 : 0.18}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={r}
                  fill={i === who ? "var(--color-lime)" : "var(--color-ink-2)"}
                  stroke={i === who ? "var(--color-lime)" : "var(--color-ivory-2)"}
                  strokeWidth="1.2"
                />
                {/* A larger, unseen target, so a person is easy to point at. */}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={Math.max(r + 5, 11)}
                  fill="transparent"
                  onPointerEnter={() => setWho(i)}
                  onClick={() => setWho((w) => (w === i ? null : i))}
                />
              </g>
            );
          })}
        </g>
      </svg>

      <div className="border-t border-line px-4 py-4 md:px-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div role="group" aria-label="Day of the simulation" className="-mx-1 flex flex-wrap items-center">
            <span className="mx-1 mr-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Day</span>
            {frames.map((f, i) => (
              <button
                key={f.day}
                type="button"
                data-cursor-free
                aria-pressed={i === k}
                aria-label={`Day ${f.day}`}
                onClick={() => choose(i)}
                className={`relative min-h-9 min-w-9 px-2 font-mono text-[12px] tabular-nums transition-colors max-lg:min-h-11 max-lg:min-w-11 ${
                  i === k ? "text-ivory" : "text-mute hover:text-ivory"
                }`}
              >
                {f.day}
                <span
                  aria-hidden
                  className={`absolute inset-x-2 bottom-1 h-px origin-left bg-lime transition-transform duration-500 ease-[var(--ease-out-expo)] max-lg:bottom-2 ${
                    i === k ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            ))}
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-ivory-2">
            {groups.map((g) => (
              <li key={g.id} className="flex items-center gap-2">
                <svg aria-hidden viewBox="0 0 18 2" className="w-[18px] overflow-visible">
                  <line x1="0" y1="1" x2="18" y2="1" stroke={g.stroke} strokeWidth="1.5" strokeDasharray={g.id === "against" ? "3 3" : undefined} />
                </svg>
                <span className={compact ? "max-xl:sr-only" : ""}>{g.label}</span>
                <span className="tabular-nums text-ivory">{sum(g)}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className={`mt-3 text-[13px] leading-relaxed text-ivory-2 ${compact ? "min-h-[2.6rem]" : "min-h-[4.2rem] sm:min-h-[2.6rem]"}`}>
          {person ? (
            <>
              <span className="text-ivory">{person.name}</span>, {person.work.toLowerCase()}:{" "}
              {degree[who!] === 0 ? "no ties beyond acquaintance yet" : `${degree[who!]} ${degree[who!] === 1 ? "tie" : "ties"} beyond acquaintance`} on day{" "}
              {frame.day}.
            </>
          ) : frame.day === 0 ? (
            <>
              <span className="text-ivory">Founding day.</span> {frame.people} people generated from the seed, already carrying{" "}
              {num(frame.known)} ties: kin, old friends, old rivals.
            </>
          ) : (
            <>
              <span className="text-ivory">Day {frame.day}.</span> {frame.people} people, {num(frame.known)} known ties, {num(frame.events)}{" "}
              events on record.{frame.said && !compact ? ` Latest in the town's chronicle: ${frame.said.text}` : ""}
            </>
          )}
        </p>

        {!compact && (
          <dl className="mt-4 grid grid-cols-3 gap-x-6 gap-y-3 border-t border-line pt-4 sm:grid-cols-5 lg:grid-cols-9">
            {kinds.map((kind, i) => (
              <div key={kind} className="flex flex-col-reverse gap-0.5">
                <dt className="text-[11px] leading-snug text-mute">{kindLabel[kind]}</dt>
                <dd className="font-display text-xl leading-none tracking-tight tabular-nums">{frame.counts[i]}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {!playing && (
        <p aria-live="polite" className="sr-only">
          {summary}
        </p>
      )}
    </div>
  );
}
