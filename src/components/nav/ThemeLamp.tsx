"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef, useSyncExternalStore } from "react";

import { getServerTheme, getTheme, setTheme, subscribeTheme, syncThemeMeta } from "@/lib/theme";

const CHAIN = 50; // resting chain length, px
const MAX_PULL = 46; // how far the chain gives before it resists
const CLICK_AT = 24; // pull distance at which the switch clicks

/** Rubber-band resistance: easy at first, firmer near the end of travel. */
const give = (dy: number) => (dy <= 0 ? dy * 0.12 : MAX_PULL * (1 - Math.exp(-dy / MAX_PULL)));
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * The theme switch: a bulb on a ball chain hanging from the top of the page.
 * Pull it down (drag, click, tap, Enter or Space) and the switch clicks; light
 * spreads from the bulb, or darkness is drawn back into it. Brushing past it
 * makes it sway.
 */
export function ThemeLamp() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const lit = theme === "light";
  const reduce = useReducedMotion();

  const pull = useMotionValue(0);
  const sway = useMotionValue(0);
  const chainHeight = useTransform(pull, (v) => CHAIN + v);
  const knob = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean; clicked: boolean } | null>(null);

  // The theme-color meta tag starts dark; match it to a remembered choice.
  useEffect(() => syncThemeMeta(), []);

  const flip = () => {
    const r = knob.current?.getBoundingClientRect();
    const origin = r ? { x: r.left + r.width / 2, y: r.top + r.height * 0.62 } : undefined;
    setTheme(getTheme() === "light" ? "dark" : "light", origin);
    navigator.vibrate?.(8);
  };

  const springBack = (velocity = 0) => {
    if (reduce) {
      pull.set(0);
      sway.set(0);
      return;
    }
    animate(pull, 0, { type: "spring", stiffness: 520, damping: 11, velocity });
    animate(sway, 0, { type: "spring", stiffness: 110, damping: 4.5, velocity: sway.getVelocity() });
  };

  /** A full pull: down, click, and a springy return with a little swing. */
  const tug = () => {
    if (reduce) {
      flip();
      return;
    }
    animate(pull, CLICK_AT + 8, { duration: 0.15, ease: [0.5, 0, 0.75, 0] }).then(() => {
      flip();
      animate(pull, 0, { type: "spring", stiffness: 520, damping: 10 });
      animate(sway, 0, {
        type: "spring",
        stiffness: 110,
        damping: 4,
        velocity: (Math.random() < 0.5 ? -1 : 1) * 70,
      });
    });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pull.stop();
    sway.stop();
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, clicked: false };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) {
      // Brushing past the bulb with a mouse sets it swaying.
      if (!reduce && e.pointerType === "mouse" && Math.abs(e.movementX) > 1) {
        animate(sway, 0, {
          type: "spring",
          stiffness: 110,
          damping: 4,
          velocity: clamp(e.movementX * 7, -140, 140),
        });
      }
      return;
    }
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.hypot(dx, dy) > 4) d.moved = true;
    pull.set(give(dy));
    if (!reduce) sway.set(clamp(-dx * 0.35, -14, 14));
    // The switch clicks partway down the pull, like a real one.
    if (!d.clicked && pull.get() >= CLICK_AT) {
      d.clicked = true;
      flip();
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.moved) tug();
    else springBack(-pull.getVelocity());
  };

  // Keyboard activation (Enter/Space) arrives as a click with no pointer.
  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e.detail === 0) tug();
  };

  return (
    <div className="group/lamp relative h-[var(--nav-h)] w-8 shrink-0">
      <motion.div
        style={{ rotate: sway, originY: 0 }}
        className="absolute inset-x-0 top-0 mx-auto flex w-fit flex-col items-center"
      >
        {/* Ceiling mount */}
        <span aria-hidden className="h-[3px] w-3.5 rounded-b-[2px] bg-ivory/35" />
        <motion.span
          aria-hidden
          style={{ height: chainHeight }}
          className="lamp-chain block w-1 text-ivory/55"
        />
        <button
          ref={knob}
          type="button"
          role="switch"
          aria-checked={lit}
          aria-label="Light mode"
          data-cursor-magnet
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClick={onClick}
          className="relative -mt-px grid h-8 w-7 cursor-grab touch-none place-items-start justify-center rounded-full outline-offset-2 active:cursor-grabbing"
        >
          <Bulb lit={lit} />
        </button>
      </motion.div>

      <span
        aria-hidden
        className="pointer-events-none absolute right-full top-[3.7rem] mr-1 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] text-mute opacity-0 transition-[opacity,transform] duration-300 ease-[var(--ease-out-expo)] translate-x-1 group-hover/lamp:translate-x-0 group-hover/lamp:opacity-100 group-has-[:focus-visible]/lamp:translate-x-0 group-has-[:focus-visible]/lamp:opacity-100"
      >
        {lit ? "Pull for dark" : "Pull for light"}
      </span>
    </div>
  );
}

/** A small bulb hanging cap-up: unlit glass in the dark, glowing in the light. */
function Bulb({ lit }: { lit: boolean }) {
  return (
    <span className="relative block h-[26px] w-4">
      <span
        aria-hidden
        className={`pointer-events-none absolute left-1/2 top-[15px] size-14 -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-700 ${
          lit ? "opacity-100" : "opacity-0 group-hover/lamp:opacity-25"
        }`}
        style={{ background: "radial-gradient(circle, rgb(255 205 96 / 0.55), transparent 68%)" }}
      />
      <svg aria-hidden viewBox="0 0 16 26" className="relative block h-[26px] w-4 overflow-visible">
        {/* Screw cap */}
        <rect x="5" y="0.5" width="6" height="5.5" rx="1" className="fill-ink-3 stroke-ivory/60" strokeWidth="1" />
        <path d="M5.5 2.5h5M5.5 4.3h5" className="stroke-ivory/35" strokeWidth="0.8" />
        {/* Glass */}
        <path
          d="M5.6 6v1.6c0 1.6-4.6 3-4.6 8.2a7 7 0 0 0 14 0c0-5.2-4.6-6.6-4.6-8.2V6Z"
          strokeWidth="1"
          className={`transition-[fill,stroke] duration-500 ${
            lit ? "fill-[#ffd36e] stroke-[#9a6a12]" : "fill-ink-2 stroke-ivory/60"
          }`}
        />
        {/* Filament */}
        <path
          d="M6 16.5l1-2.2 1 2.2 1-2.2 1 2.2"
          fill="none"
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-[stroke] duration-500 ${lit ? "stroke-[#b3541b]" : "stroke-ivory/45"}`}
        />
        {/* Highlight */}
        <path
          d="M4 13.2c.4-1.4 1.2-2.3 2-2.8"
          fill="none"
          strokeWidth="0.9"
          strokeLinecap="round"
          className={lit ? "stroke-white/80" : "stroke-ivory/25"}
        />
      </svg>
    </span>
  );
}
