"use client";

import { useMemo, useState } from "react";

/**
 * Interactive port of streaks() from internal/habit/streak.go.
 * Days are integers; day 0 is a Monday, so a week starts at d - (d % 7).
 */
type Frequency = "daily" | "weekly";

const DAYS = 42;
const TODAY = 38; // a Thursday in the sixth week
const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const INITIAL = [
  2, 3, 4, 5, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 22, 23, 24, 25, 26, 27,
  29, 30, 31, 32, 33, 34, 35, 36, 37,
];

const periodOf = (f: Frequency, d: number) => (f === "weekly" ? d - (d % 7) : d);
const periodDays = (f: Frequency) => (f === "weekly" ? 7 : 1);

function streaks(f: Frequency, completions: number[], today: number) {
  const done = new Set(completions.map((d) => periodOf(f, d)));
  const step = periodDays(f);
  const periods = Array.from(done).sort((a, b) => a - b);
  let run = 0;
  let longest = 0;
  periods.forEach((p, i) => {
    run = i > 0 && p === periods[i - 1] + step ? run + 1 : 1;
    longest = Math.max(longest, run);
  });
  // The current period is still in progress: not done yet doesn't break it.
  let p = periodOf(f, today);
  if (!done.has(p)) p -= step;
  let current = 0;
  while (done.has(p)) {
    current++;
    p -= step;
  }
  return { current, longest };
}

export function StreakDemo() {
  const [freq, setFreq] = useState<Frequency>("daily");
  const [days, setDays] = useState<Set<number>>(() => new Set(INITIAL));
  const result = useMemo(() => streaks(freq, Array.from(days), TODAY), [freq, days]);

  const toggle = (d: number) =>
    setDays((prev) => {
      const next = new Set(prev);
      if (next.has(d)) next.delete(d);
      else next.add(d);
      return next;
    });

  const unit = freq === "daily" ? "day" : "week";

  return (
    <div className="rounded-[2px] border border-line bg-ink-2 p-5 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] text-mute">streaks(frequency, completions, today)</p>
          <p className="mt-2 max-w-[28rem] text-sm leading-relaxed text-ivory-2">
            Tap days to mark completions. Today hasn&rsquo;t been checked in yet, but the streak
            still holds: an unfinished period never breaks it.
          </p>
        </div>
        <div className="flex rounded-full border border-line-strong p-1" role="group" aria-label="Habit frequency">
          {(["daily", "weekly"] as const).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={freq === f}
              onClick={() => setFreq(f)}
              className={`rounded-full px-4 py-1.5 font-mono text-xs transition-colors ${
                freq === f ? "bg-lime text-ink" : "text-ivory-2 hover:text-ivory"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,26rem)_auto] md:items-end md:gap-16">
        <div>
          <div className="grid grid-cols-7 gap-1.5 font-mono text-[10px] text-mute">
            {DOW.map((d) => (
              <span key={d} className="pb-1 text-center">{d}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: DAYS }, (_, d) => {
              const future = d > TODAY;
              const isToday = d === TODAY;
              const done = days.has(d);
              const weekDone =
                freq === "weekly" &&
                Array.from(days).some((x) => periodOf("weekly", x) === periodOf("weekly", d));
              return (
                <button
                  key={d}
                  type="button"
                  disabled={future}
                  aria-pressed={done}
                  aria-label={`Day ${d + 1}${isToday ? ", today" : ""}${done ? ", completed" : ""}`}
                  onClick={() => toggle(d)}
                  className={`relative aspect-square rounded-[3px] border transition-colors duration-200 ${
                    future
                      ? "cursor-not-allowed border-line/40 bg-transparent"
                      : done
                        ? "border-lime bg-lime"
                        : weekDone
                          ? "border-lime/40 bg-lime/10 hover:border-lime"
                          : "border-line-strong bg-ink-3 hover:border-ivory"
                  } ${isToday ? "ring-2 ring-ivory ring-offset-2 ring-offset-ink-2" : ""}`}
                />
              );
            })}
          </div>
          <p className="mt-3 font-mono text-[10px] text-mute">
            outlined square = today · weekly habits count Monday–Sunday weeks
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-6 md:grid-cols-1">
          <div>
            <dt className="eyebrow">Current streak</dt>
            <dd className="font-display text-5xl tabular-nums" aria-live="polite">
              {result.current}
              <span className="ml-2 font-sans text-sm text-mute">
                {unit}
                {result.current === 1 ? "" : "s"}
              </span>
            </dd>
          </div>
          <div>
            <dt className="eyebrow">Longest</dt>
            <dd className="font-display text-5xl tabular-nums text-ivory-2">
              {result.longest}
              <span className="ml-2 font-sans text-sm text-mute">
                {unit}
                {result.longest === 1 ? "" : "s"}
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
