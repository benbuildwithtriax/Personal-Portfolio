"use client";

import { useState } from "react";
import type { StaticImageData } from "next/image";

import { InView } from "@/components/ui/InView";
import { BrowserFrame } from "@/components/visuals/BrowserFrame";
import { PhoneFrame } from "@/components/visuals/PhoneFrame";

type Img = { src: StaticImageData; alt: string; caption: string };

/** The live Triax site, captured whole, viewed as a desktop or as phones. */
export function SiteViewer({ long, phones }: { long: Img; phones: Img[] }) {
  const [view, setView] = useState<"desktop" | "mobile">("desktop");
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[11px] text-mute">Captured from triax.com.ng, 18 December 2026</p>
        <div role="group" aria-label="Device" className="inline-flex rounded-full border border-line-strong p-1">
          {(["desktop", "mobile"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`rounded-full px-4 py-1.5 font-mono text-[11px] capitalize transition-colors ${
                view === v ? "bg-ivory text-ink" : "text-ivory-2 hover:text-ivory"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {view === "desktop" ? (
        <InView>
          <BrowserFrame src={long.src} alt={long.alt} url="triax.com.ng" autoScroll priority sizes="(min-width: 1024px) 88vw, 94vw" />
          <p className="mt-4 font-mono text-xs text-mute">{long.caption} It scrolls on its own; hover or focus to hold it.</p>
        </InView>
      ) : (
        <div className="grid grid-cols-3 gap-3 sm:gap-8 md:px-[12%]">
          {phones.map((p, i) => (
            <figure key={p.caption} className={i === 1 ? "sm:-translate-y-6" : ""}>
              <PhoneFrame src={p.src} alt={p.alt} sizes="(min-width: 768px) 22vw, 30vw" />
              <figcaption className="mt-3 text-center font-mono text-[10.5px] text-mute">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
