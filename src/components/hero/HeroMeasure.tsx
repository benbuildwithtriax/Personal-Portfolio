"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { measurements } from "@/content/measurements";

const HOLD = 4600; // ms each measurement stays on the readout

/**
 * The hero's signature: an engineering callout drawn from the word
 * "Measured." to a readout that records one real project measurement at a
 * time, with what it measures and a link to its evidence. The digits settle
 * like an instrument taking a reading.
 *
 * Auto-advance pauses on hover, on focus, off screen, in a background tab and
 * under reduced motion, and can be paused or stepped with the controls.
 */
export function HeroMeasure({ anchorId }: { anchorId: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false); // hover or focus inside
  const [onScreen, setOnScreen] = useState(true);
  const [reduce, setReduce] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const [shown, setShown] = useState(measurements[0].value);

  const m = measurements[i];
  const running = !paused && !held && onScreen && !reduce;

  // Reduced motion: no auto-advance and no digit settling.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Desktop: anchor the callout to the end of "Measured.".
  useEffect(() => {
    const el = root.current;
    const anchor = document.getElementById(anchorId);
    const host = el?.parentElement;
    if (!el || !anchor || !host) return;
    const wide = window.matchMedia("(min-width: 64rem)");
    const place = () => {
      if (!wide.matches) return setPos(null);
      const a = anchor.getBoundingClientRect();
      const h = host.getBoundingClientRect();
      setPos({ left: a.right - h.left, top: a.top - h.top + a.height * 0.56 });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(anchor);
    ro.observe(host);
    wide.addEventListener("change", place);
    document.fonts?.ready.then(place);
    return () => {
      ro.disconnect();
      wide.removeEventListener("change", place);
    };
  }, [anchorId]);

  // Pause when the hero is off screen or the tab is hidden.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let inView = true;
    const sync = () => setOnScreen(inView && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const next = useCallback(() => setI((v) => (v + 1) % measurements.length), []);

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(next, HOLD);
    return () => window.clearTimeout(t);
  }, [running, i, next]);

  // Each new reading settles digit by digit, left to right.
  useEffect(() => {
    const target = m.value;
    if (reduce) return;
    const start = performance.now();
    const settle = 520;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / settle);
      const locked = Math.floor(p * target.length);
      let out = "";
      for (let k = 0; k < target.length; k++) {
        const c = target[k];
        out += k < locked || !/\d/.test(c) ? c : String(Math.floor(Math.random() * 10));
      }
      setShown(out);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [m.value, reduce]);

  const n = (v: number) => String(v + 1).padStart(2, "0");

  return (
    <div
      ref={root}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHeld(false);
      }}
      style={pos ? { left: pos.left, top: pos.top } : undefined}
      className={
        pos
          ? "absolute z-10 flex -translate-y-1/2 items-center"
          : "relative mt-6 flex items-start lg:invisible"
      }
    >
      {/* Leader: anchor point, measured line and end tick. */}
      <span aria-hidden className="relative mr-3 flex shrink-0 items-center self-center lg:mr-4">
        <span className="hidden size-[7px] rounded-full border border-lime lg:block" />
        <span key={`line-${i}`} className="measure-line block h-px w-8 bg-lime/70 lg:ml-1 lg:w-16" />
        <span className="block h-3 w-px bg-lime/70" />
      </span>

      <div key={`read-${i}`} className="measure-read min-w-0 lg:w-[19rem]">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
          <span aria-hidden className="text-lime">M-{n(i)}</span>
          <span aria-hidden> · </span>
          {m.quantity}
        </p>
        <p className="mt-1 flex items-baseline gap-3">
          <span
            aria-hidden
            className="font-display text-[2rem] leading-none tracking-tight tabular-nums lg:text-[2.75rem]"
          >
            {reduce ? m.value : shown}
          </span>
          <span className="sr-only">{m.value}</span>
          <span className="truncate text-xs text-mute lg:hidden">{m.project}</span>
        </p>
        <p className="mt-2 hidden max-w-[19rem] text-xs leading-relaxed text-ivory-2 lg:block">
          {m.method}.
        </p>
        <p className="mt-1.5 hidden font-mono text-[9.5px] leading-relaxed text-mute lg:block">
          {m.project} · {m.source}
        </p>

        <div className="mt-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
          <span aria-hidden className="tabular-nums">
            {n(i)} / {n(measurements.length - 1)}
          </span>
          {/* Time left on this reading. */}
          <span aria-hidden className="relative h-px w-10 overflow-hidden bg-line-strong">
            <span
              key={`bar-${i}`}
              className="measure-timer absolute inset-0 origin-left bg-lime"
              style={{
                animationDuration: `${HOLD}ms`,
                animationPlayState: running ? "running" : "paused",
              }}
            />
          </span>
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused || reduce ? "Play measurements" : "Pause measurements"}
            className="-m-2 grid size-8 place-items-center rounded-full transition-colors hover:text-ivory"
          >
            {paused || reduce ? <PlayIcon /> : <PauseIcon />}
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next measurement"
            className="-m-2 grid size-8 place-items-center rounded-full transition-colors hover:text-ivory"
          >
            <span aria-hidden>→</span>
          </button>
          <Link
            href={m.href}
            className="link-underline ml-auto whitespace-nowrap text-ivory-2 hover:text-ivory"
            aria-label={`Evidence for ${m.value} ${m.quantity.toLowerCase()}: ${m.project} case study`}
          >
            Evidence
          </Link>
        </div>
      </div>
    </div>
  );
}

function PauseIcon() {
  return (
    <svg aria-hidden viewBox="0 0 10 10" className="size-2.5 fill-current">
      <rect x="1.5" y="1" width="2.2" height="8" rx="0.6" />
      <rect x="6.3" y="1" width="2.2" height="8" rx="0.6" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg aria-hidden viewBox="0 0 10 10" className="size-2.5 fill-current">
      <path d="M2 1.2v7.6a.5.5 0 0 0 .76.43l6.1-3.8a.5.5 0 0 0 0-.86l-6.1-3.8A.5.5 0 0 0 2 1.2Z" />
    </svg>
  );
}
