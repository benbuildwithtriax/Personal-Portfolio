"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { Shot } from "@/content/projects";

export type Chapter = { name: string; note: string; shots: Shot[] };

/**
 * A horizontal editorial gallery of the studio's approved stills, in
 * chapters. Scroll, drag, use the buttons, or focus it and use the arrow keys.
 */
export function StudioGallery({ chapters }: { chapters: Chapter[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(0);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const read = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
      const marks = Array.from(el.querySelectorAll<HTMLElement>("[data-chapter]"));
      let c = 0;
      marks.forEach((m, i) => {
        if (m.offsetLeft - el.scrollLeft < el.clientWidth * 0.5) c = i;
      });
      setCurrent(c);
    };
    read();
    el.addEventListener("scroll", read, { passive: true });
    return () => el.removeEventListener("scroll", read);
  }, []);

  const smooth = () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
  const by = (dir: number) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.7, behavior: smooth() });
  const go = (i: number) => {
    const el = track.current;
    const m = el?.querySelectorAll<HTMLElement>("[data-chapter]")[i];
    if (el && m) el.scrollTo({ left: m.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: smooth() });
  };

  return (
    <div>
      <div className="container-x flex flex-wrap items-end justify-between gap-6">
        <div role="group" aria-label="Chapters" className="flex flex-wrap gap-x-6 gap-y-2">
          {chapters.map((c, i) => (
            <button
              key={c.name}
              type="button"
              aria-pressed={i === current}
              onClick={() => go(i)}
              className={`group flex items-baseline gap-2 py-1 text-left transition-colors ${i === current ? "text-ivory" : "text-mute hover:text-ivory-2"}`}
            >
              <span className="font-mono text-[10.5px] text-lime">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-xl tracking-tight md:text-2xl">{c.name}</span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => by(-1)} aria-label="Scroll the gallery back" className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors hover:border-lime hover:text-lime">
            ←
          </button>
          <button type="button" onClick={() => by(1)} aria-label="Scroll the gallery on" className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors hover:border-lime hover:text-lime">
            →
          </button>
        </div>
      </div>

      <div
        ref={track}
        tabIndex={0}
        role="region"
        aria-label="Studio stills. Use the arrow keys to scroll."
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || !track.current) return;
          drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || !track.current) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 4) {
            d.moved = true;
            track.current.dataset.dragging = "";
          }
          track.current.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => {
          drag.current = null;
          if (track.current) delete track.current.dataset.dragging;
        }}
        onPointerLeave={() => {
          drag.current = null;
          if (track.current) delete track.current.dataset.dragging;
        }}
        className="studio-track mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] pb-6 outline-offset-4 [scrollbar-width:none] data-[dragging]:cursor-grabbing data-[dragging]:snap-none md:cursor-grab md:gap-8 [&::-webkit-scrollbar]:hidden"
      >
        {chapters.map((c, i) => (
          <div key={c.name} className="flex shrink-0 gap-5 md:gap-8">
            <div data-chapter className="flex w-[min(70vw,15rem)] shrink-0 snap-start flex-col justify-end border-l border-lime/60 pb-2 pl-5">
              <p className="font-mono text-[10.5px] text-lime">Chapter {String(i + 1).padStart(2, "0")}</p>
              <p className="mt-2 font-display text-[clamp(2rem,3.5vw,3rem)] leading-none tracking-tight">{c.name}</p>
              <p className="mt-4 text-[13px] leading-relaxed text-ivory-2">{c.note}</p>
            </div>
            {c.shots.map((s) => (
              <figure key={s.caption} className="shrink-0 snap-start">
                <div className="h-[clamp(15rem,52vh,32rem)] overflow-hidden rounded-[2px] border border-line bg-ivory/5">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    placeholder="blur"
                    draggable={false}
                    sizes="(min-width: 768px) 60vw, 85vw"
                    className="h-full w-auto max-w-none select-none"
                  />
                </div>
                <figcaption className="mt-3 max-w-[30rem] font-mono text-xs text-mute">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        ))}
        <div aria-hidden className="w-[10vw] shrink-0" />
      </div>

      <div className="container-x">
        <div aria-hidden className="h-px bg-line">
          <div className="h-px origin-left bg-lime" style={{ transform: `scaleX(${Math.max(0.04, progress)})` }} />
        </div>
      </div>
    </div>
  );
}
