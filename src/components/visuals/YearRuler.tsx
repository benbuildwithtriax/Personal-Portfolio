"use client";

import { useMemo, useRef, useState } from "react";

import { chronosEvents } from "@/content/chronosEvents";

/**
 * The Chronos collection on one line: every year from 1900 to 2025 as a
 * graduation, and each of the archive's 89 events as a mark over its year.
 * Drag along it, or use the arrow keys, to choose a year and step into it on
 * the live site. Years and titles come from the project's own content files.
 */
const FIRST = 1900;
const LAST = 2025;
const SPAN = LAST - FIRST;
const LIVE = "https://chronos-time-travel-ten.vercel.app";

const at = (year: number) => `${((year - FIRST) / SPAN) * 100}%`;
const years = Array.from({ length: SPAN + 1 }, (_, i) => FIRST + i);

export function YearRuler() {
  const [year, setYear] = useState(1960);
  const track = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const byYear = useMemo(() => {
    const m = new Map<number, string[]>();
    for (const [y, title] of chronosEvents) m.set(y, [...(m.get(y) ?? []), title]);
    return m;
  }, []);
  const eventYears = useMemo(() => [...byYear.keys()].sort((a, b) => a - b), [byYear]);

  const here = byYear.get(year) ?? [];
  const before = eventYears.filter((y) => y < year).at(-1);
  const after = eventYears.find((y) => y > year);
  const nearest =
    before === undefined ? after : after === undefined ? before : year - before <= after - year ? before : after;

  const read = (clientX: number) => {
    const r = track.current?.getBoundingClientRect();
    if (!r) return;
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    setYear(FIRST + Math.round(p * SPAN));
  };

  return (
    <div>
      <div
        className="relative touch-pan-y select-none rounded-[3px] border border-line bg-ink-2 px-4 pt-5 pb-9 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-lime sm:px-7"
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          read(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && read(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <input
          type="range"
          min={FIRST}
          max={LAST}
          step={1}
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          aria-label="Year"
          aria-valuetext={`${year}: ${here.length ? here.join("; ") : "no event in the collection"}`}
          className="sr-only"
        />
        <div ref={track} aria-hidden className="relative h-20 cursor-ew-resize sm:h-24">
          {/* Events, stacked over their year. */}
          {chronosEvents.map(([y, , slug], i) => {
            const nth = chronosEvents.slice(0, i).filter(([other]) => other === y).length;
            return (
              <span
                key={slug}
                className={`absolute size-[5px] -translate-x-1/2 rounded-full transition-colors duration-300 sm:size-[7px] ${
                  y === year ? "bg-lime" : "bg-ivory-2/70"
                }`}
                style={{ left: at(y), bottom: `calc(1.75rem + ${nth} * 0.7rem)` }}
              />
            );
          })}
          {/* One graduation per year, longer on the fives and the tens. */}
          {years.map((y) => (
            <span
              key={y}
              className={`absolute bottom-0 w-px -translate-x-1/2 ${y % 10 === 0 ? "h-5 bg-ivory-2" : y % 5 === 0 ? "h-3 bg-line-strong" : "h-1.5 bg-line-strong max-sm:hidden"}`}
              style={{ left: at(y) }}
            />
          ))}
          <span className="absolute inset-x-0 bottom-0 h-px bg-line-strong" />
          {/* The hand. */}
          <span
            className="absolute -top-2 -bottom-2 w-px -translate-x-1/2 bg-lime transition-[left] duration-150 ease-out motion-reduce:transition-none"
            style={{ left: at(year) }}
          >
            <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-lime" />
          </span>
          {years
            .filter((y) => y % 10 === 0)
            .map((y) => (
              <span
                key={y}
                className={`absolute -bottom-6 -translate-x-1/2 font-mono text-[9.5px] text-mute ${y % 20 ? "max-sm:hidden" : ""}`}
                style={{ left: at(y) }}
              >
                {y}
              </span>
            ))}
        </div>
      </div>

      <div className="mt-8 grid gap-x-8 gap-y-5 md:grid-cols-12">
        <p className="font-display text-[clamp(3.75rem,9vw,6.5rem)] leading-[0.85] tracking-[-0.04em] tabular-nums md:col-span-4">{year}</p>
        <div className="md:col-span-5">
          {here.length ? (
            <ul className="space-y-2">
              {here.map((t) => (
                <li key={t} className="flex gap-3 font-display text-xl leading-snug tracking-tight">
                  <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-lime" />
                  {t}
                </li>
              ))}
            </ul>
          ) : (
            <p className="leading-relaxed text-ivory-2">
              No event from {year} is in the collection.
              {nearest !== undefined && (
                <>
                  {" "}
                  The nearest is {byYear.get(nearest)![0]}, {nearest}.
                </>
              )}
            </p>
          )}
          <p className="mt-3 font-mono text-[11px] text-mute">
            {here.length} of 89 events · the year itself has a page either way
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 md:col-span-3 md:items-end">
          <a
            href={`${LIVE}/time-machine/${year}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-sm text-lime"
          >
            Step into {year} on Chronos ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <div className="flex gap-2">
            <Jump label="Previous year with an event" to={before} go={setYear}>
              ←
            </Jump>
            <Jump label="Next year with an event" to={after} go={setYear}>
              →
            </Jump>
          </div>
        </div>
      </div>
    </div>
  );
}

function Jump({
  label,
  to,
  go,
  children,
}: {
  label: string;
  to: number | undefined;
  go: (y: number) => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={to === undefined}
      onClick={() => to !== undefined && go(to)}
      className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors hover:border-lime hover:text-lime disabled:opacity-30"
    >
      <span aria-hidden>{children}</span>
    </button>
  );
}
