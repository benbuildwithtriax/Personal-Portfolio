"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop-only cursor: a dot that tracks the pointer exactly and a ring that
 * follows with easing. Over links it grows; elements with data-cursor="..."
 * show a label (e.g. "View case"). Disabled on touch and for reduced motion.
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
    let tx = -100, ty = -100, rx = -100, ry = -100;
    let frame = 0;
    let visible = false;

    const loop = () => {
      rx += (tx - rx) * 0.2;
      ry += (ty - ry) * 0.2;
      d.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (Math.abs(tx - rx) > 0.1 || Math.abs(ty - ry) > 0.1) {
        frame = requestAnimationFrame(loop);
      } else {
        frame = 0;
      }
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        rx = tx;
        ry = ty;
        d.style.opacity = "1";
        r.style.opacity = "1";
      }
      kick();
    };
    const onOver = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest?.("[data-cursor], a, button, [role='button'], summary");
      const text = t?.getAttribute("data-cursor") ?? "";
      r.dataset.state = t ? (text ? "label" : "link") : "";
      if (label.current) label.current.textContent = text;
    };
    const onLeave = () => {
      visible = false;
      d.style.opacity = "0";
      r.style.opacity = "0";
    };
    const onDown = () => r.classList.add("scale-90");
    const onUp = () => r.classList.remove("scale-90");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      root.classList.remove("has-cursor");
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] hidden [@media(pointer:fine)]:block">
      <div
        ref={dot}
        className="absolute -left-[3px] -top-[3px] size-1.5 rounded-full bg-lime opacity-0 transition-opacity duration-300"
      />
      <div
        ref={ring}
        data-state=""
        className="group absolute -left-5 -top-5 grid size-10 place-items-center rounded-full border border-ivory/40 opacity-0 transition-[opacity,width,height,left,top,background-color,border-color] duration-300 ease-out data-[state=label]:-left-11 data-[state=label]:-top-11 data-[state=label]:size-22 data-[state=label]:border-lime data-[state=label]:bg-lime data-[state=link]:-left-7 data-[state=link]:-top-7 data-[state=link]:size-14 data-[state=link]:border-lime/80"
      >
        <span
          ref={label}
          className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink opacity-0 transition-opacity duration-200 group-data-[state=label]:opacity-100"
        />
      </div>
    </div>
  );
}
