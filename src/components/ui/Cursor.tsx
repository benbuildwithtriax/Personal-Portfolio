"use client";

import { useEffect, useRef } from "react";

const RING = 36; // resting ring diameter, px
const LABEL = 88; // diameter when showing a label ("View case")
const PAD = 7; // breathing room when the ring wraps a small control
const MAX_WRAP = { w: 340, h: 96 }; // larger targets get a grown ring instead
const INTERACTIVE = "[data-cursor], [data-cursor-magnet], a, button, [role='button'], [role='switch'], summary";

/**
 * Desktop-only cursor.
 * - The dot sits exactly on the pointer, written on every pointer event.
 * - The ring chases it with a frame-rate-independent critically damped
 *   spring, and stretches along its direction of travel when moving fast.
 * - Over a small control the ring wraps it as a pill and the dot hides; over
 *   larger links it grows; elements with data-cursor="..." show a label.
 * Disabled on touch screens and for reduced motion.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce || !dot.current || !ring.current) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");
    const d = dot.current;
    const r = ring.current;

    // Pointer, and the ring's spring state (position, size, velocity).
    let px = -100, py = -100;
    const s = { x: -100, y: -100, vx: 0, vy: 0, w: RING, h: RING, vw: 0, vh: 0, stretch: 0, angle: 0, press: 1 };
    let target: Element | null = null;
    let mode: "" | "link" | "label" | "wrap" = "";
    let pressed = false;
    let visible = false;
    let last = 0;
    let frame = 0;

    /** One step of a critically damped spring (smooth, never overshoots). */
    const spring = (x: number, v: number, to: number, time: number, dt: number) => {
      const omega = 2 / time;
      const k = omega * dt;
      const decay = 1 / (1 + k + 0.48 * k * k + 0.235 * k * k * k);
      const change = x - to;
      const temp = (v + omega * change) * dt;
      return { x: to + (change + temp) * decay, v: (v - omega * temp) * decay };
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;

      // Where the ring wants to be, and how big.
      let tx = px, ty = py, tw = RING, th = RING;
      if (mode === "wrap" && target?.isConnected) {
        const b = target.getBoundingClientRect();
        const cx = b.left + b.width / 2;
        const cy = b.top + b.height / 2;
        // Centre on the control, leaning slightly toward the pointer.
        tx = cx + (px - cx) * 0.14;
        ty = cy + (py - cy) * 0.14;
        tw = b.width + PAD * 2;
        th = b.height + PAD * 2;
      } else if (mode === "label") {
        tw = th = LABEL;
      } else if (mode === "link") {
        tw = th = RING * 1.55;
      }

      const fx = spring(s.x, s.vx, tx, 0.085, dt);
      const fy = spring(s.y, s.vy, ty, 0.085, dt);
      const fw = spring(s.w, s.vw, tw, 0.12, dt);
      const fh = spring(s.h, s.vh, th, 0.12, dt);
      s.x = fx.x; s.vx = fx.v;
      s.y = fy.x; s.vy = fy.v;
      s.w = fw.x; s.vw = fw.v;
      s.h = fh.x; s.vh = fh.v;

      // Stretch along the direction of travel; none while wrapping a control.
      const speed = Math.hypot(s.vx, s.vy);
      const want = mode === "wrap" || mode === "label" ? 0 : Math.min(speed / 4200, 0.32);
      s.stretch += (want - s.stretch) * (1 - Math.exp(-dt * 18));
      if (speed > 60) s.angle = Math.atan2(s.vy, s.vx);
      s.press += ((pressed ? 0.86 : 1) - s.press) * (1 - Math.exp(-dt * 22));

      const sx = (1 + s.stretch) * s.press;
      const sy = (1 - s.stretch * 0.55) * s.press;
      const radius = mode === "wrap" ? Math.min(s.w, s.h) / 2 : s.w / 2;
      r.style.width = `${s.w}px`;
      r.style.height = `${s.h}px`;
      r.style.borderRadius = `${radius}px`;
      r.style.transform =
        `translate3d(${s.x - s.w / 2}px, ${s.y - s.h / 2}px, 0) rotate(${s.angle}rad) scale(${sx}, ${sy}) rotate(${-s.angle}rad)`;

      const settled =
        Math.abs(s.x - tx) < 0.05 && Math.abs(s.y - ty) < 0.05 &&
        Math.abs(s.w - tw) < 0.05 && Math.abs(s.h - th) < 0.05 &&
        s.stretch < 0.001 && Math.abs(s.press - (pressed ? 0.86 : 1)) < 0.001;
      // Keep running while wrapping: the control may move (scroll, magnetism).
      frame = settled && mode !== "wrap" ? 0 : requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(loop);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      // The dot is written immediately: no waiting a frame, no easing.
      d.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      if (!visible) {
        visible = true;
        s.x = px;
        s.y = py;
        root.dataset.cursorVisible = "on";
      }
      kick();
    };

    const onOver = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest?.(INTERACTIVE) ?? null;
      target = t;
      const text = t?.getAttribute("data-cursor") ?? "";
      if (!t) mode = "";
      else if (text) mode = "label";
      // Controls that sit edge to edge: a wrapped ring would cover the next one.
      else if (t.hasAttribute("data-cursor-free")) mode = "link";
      else {
        const b = t.getBoundingClientRect();
        mode = b.width <= MAX_WRAP.w && b.height <= MAX_WRAP.h ? "wrap" : "link";
      }
      r.dataset.state = mode;
      d.dataset.state = mode;
      if (label.current) label.current.textContent = text;
      kick();
    };

    const onLeave = () => {
      visible = false;
      root.dataset.cursorVisible = "off";
    };
    const onDown = () => {
      pressed = true;
      kick();
    };
    const onUp = () => {
      pressed = false;
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    return () => {
      root.classList.remove("has-cursor");
      delete root.dataset.cursorVisible;
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="cursor-layer pointer-events-none fixed inset-0 z-[90] hidden opacity-0 transition-opacity duration-300 [@media(pointer:fine)]:block [[data-cursor-visible=on]_&]:opacity-100"
    >
      <div
        ref={ring}
        data-state=""
        className="group absolute left-0 top-0 grid place-items-center border border-ivory/45 will-change-transform transition-[background-color,border-color] duration-300 data-[state=label]:border-lime data-[state=label]:bg-lime data-[state=link]:border-lime/80 data-[state=wrap]:border-lime/70 data-[state=wrap]:bg-lime/8"
        style={{ width: RING, height: RING, borderRadius: RING / 2, transform: "translate3d(-100px,-100px,0)" }}
      >
        <span
          ref={label}
          className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink opacity-0 transition-opacity duration-200 group-data-[state=label]:opacity-100"
        />
      </div>
      <div
        ref={dot}
        data-state=""
        className="group/dot absolute -left-[3px] -top-[3px] will-change-transform"
        style={{ transform: "translate3d(-100px,-100px,0)" }}
      >
        <span className="block size-1.5 rounded-full bg-lime transition-transform duration-300 ease-[var(--ease-out-expo)] group-data-[state=label]/dot:scale-0 group-data-[state=wrap]/dot:scale-0" />
      </div>
    </div>
  );
}
