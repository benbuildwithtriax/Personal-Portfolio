"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useState } from "react";

export type Pair = { page: string; before: StaticImageData; after: StaticImageData; alt: string };

export const BEFORE_LABEL = "As inherited — 21 October 2026";
export const AFTER_LABEL = "Current implementation";

/**
 * A wipe between the codebase as inherited and the site as it is now. The
 * range input is the control, so it works with a keyboard and screen reader.
 */
export function BeforeAfter({
  pairs,
  note,
  compact = false,
  sizes = "(min-width: 1024px) 88vw, 94vw",
}: {
  pairs: Pair[];
  note: string;
  /** On the home page: tighter spacing around the same control. */
  compact?: boolean;
  sizes?: string;
}) {
  const [k, setK] = useState(0);
  const [pos, setPos] = useState(50);
  const id = useId();
  const p = pairs[k];

  return (
    <figure>
      <div className={`${compact ? "mb-3" : "mb-5"} flex flex-wrap items-center justify-between gap-x-4 gap-y-2`}>
        <div role="group" aria-label="Page" className="flex flex-wrap gap-2">
          {pairs.map((x, i) => (
            <button
              key={x.page}
              type="button"
              aria-pressed={i === k}
              onClick={() => setK(i)}
              className={`min-h-8 rounded-full border px-3.5 font-mono max-md:min-h-11 text-[11px] transition-colors ${
                i === k ? "border-lime bg-lime text-ink" : "border-line-strong text-ivory-2 hover:border-ivory/60"
              }`}
            >
              {x.page}
            </button>
          ))}
        </div>
        <label htmlFor={id} className="font-mono text-[11px] text-mute">
          Drag to compare · {pos}%
        </label>
      </div>

      <div className="relative overflow-hidden rounded-md outline-offset-3 outline-lime has-[:focus-visible]:outline-2 border border-line-strong bg-ink-3 shadow-[0_40px_120px_-40px_var(--shadow-deep)]">
        <div className="relative aspect-[16/10]">
          <Image
            src={p.after}
            alt={`${p.page}, ${AFTER_LABEL.toLowerCase()}: ${p.alt}`}
            placeholder="blur"
            sizes={sizes}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <Image
              src={p.before}
              alt={`${p.page}, as inherited`}
              placeholder="blur"
              sizes={sizes}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-lime" style={{ left: `${pos}%` }}>
            <span className="absolute top-1/2 left-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-lime bg-ink/85 font-mono text-[11px] text-lime backdrop-blur">
              ⟷
            </span>
          </div>
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-sm bg-ink/85 px-2.5 py-1 font-mono text-[10.5px] max-sm:bottom-auto max-sm:left-2 max-sm:top-2 max-sm:px-2 max-sm:text-[9.5px] text-ivory backdrop-blur">
            {BEFORE_LABEL}
          </span>
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-sm bg-lime px-2.5 py-1 font-mono text-[10.5px] max-sm:bottom-2 max-sm:right-2 max-sm:px-2 max-sm:text-[9.5px] text-ink">
            {AFTER_LABEL}
          </span>
          <input
            id={id}
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-valuetext={`${pos}% showing the inherited version`}
            className="before-after-range absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
          />
        </div>
      </div>
      <figcaption className={`max-w-[48rem] text-mute ${compact ? "mt-3 text-[12px] leading-snug" : "mt-4 font-mono text-xs leading-relaxed"}`}>{note}</figcaption>
    </figure>
  );
}
