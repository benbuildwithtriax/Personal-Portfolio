"use client";

import type { StaticImageData } from "next/image";
import { useState } from "react";

import { BrowserFrame } from "@/components/visuals/BrowserFrame";
import { PhoneFrame } from "@/components/visuals/PhoneFrame";

export type Step = {
  name: string;
  title: string;
  body: string;
  desktop: { src: StaticImageData; alt: string };
  mobile?: { src: StaticImageData; alt: string };
  /** Shown in the browser frame for this step, in place of the walkthrough's. */
  url?: string;
};

/**
 * A walk through real captured screens, one step at a time, on a desktop or
 * a phone. `note` says where the captures come from; `demo` marks them as a
 * demonstration rather than a running service.
 */
export function Walkthrough({
  steps,
  note,
  url,
  demo = false,
}: {
  steps: Step[];
  note: React.ReactNode;
  /** The address shown in the browser frame. */
  url: string;
  demo?: boolean;
}) {
  const [k, setK] = useState(0);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const s = steps[k];
  const showPhone = device === "mobile" && s.mobile;

  return (
    <div>
      <div
        className={`flex flex-wrap items-center justify-between gap-4 ${
          demo ? "rounded-[3px] border border-dashed border-ember/60 px-4 py-3" : ""
        }`}
      >
        <p className={`font-mono text-[11px] leading-relaxed ${demo ? "text-ivory-2" : "text-mute"}`}>{note}</p>
        <div role="group" aria-label="Device" className="inline-flex rounded-full border border-line-strong p-1">
          {(["desktop", "mobile"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={device === v}
              onClick={() => setDevice(v)}
              className={`rounded-full px-4 py-1.5 font-mono text-[11px] capitalize transition-colors ${
                device === v ? "bg-ivory text-ink" : "text-ivory-2 hover:text-ivory"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <ol className="min-w-0 lg:col-span-4" aria-label="Walkthrough steps">
          {steps.map((x, i) => (
            <li key={x.name} className="border-t border-line last:border-b">
              <button
                type="button"
                aria-pressed={i === k}
                onClick={() => setK(i)}
                className="group grid w-full grid-cols-[2.25rem_1fr] items-baseline py-4 text-left"
              >
                <span className={`font-mono text-[11px] ${i === k ? "text-lime" : "text-mute"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className={`block font-display text-xl tracking-tight transition-colors ${i === k ? "text-ivory" : "text-ivory-2 group-hover:text-ivory"}`}>
                    {x.name}
                  </span>
                  <span
                    className={`grid text-[13.5px] leading-relaxed text-ivory-2 transition-[grid-template-rows,opacity] duration-500 ${
                      i === k ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <span className="overflow-hidden">{x.body}</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="min-w-0 lg:col-span-8" aria-live="polite">
          <p className="sr-only">
            Step {k + 1} of {steps.length}: {s.title}
          </p>
          <div key={`${k}-${showPhone ? "m" : "d"}`} className="walk-frame">
            {showPhone && s.mobile ? (
              <div className="mx-auto w-[min(62%,18rem)]">
                <PhoneFrame src={s.mobile.src} alt={s.mobile.alt} sizes="(min-width: 1024px) 20vw, 60vw" />
              </div>
            ) : (
              <BrowserFrame src={s.desktop.src} alt={s.desktop.alt} url={s.url ?? url} scrollable={false} sizes="(min-width: 1024px) 60vw, 94vw" />
            )}
          </div>
          <div className="mt-5 flex items-center justify-between gap-4">
            <p className="font-mono text-xs text-mute">
              {s.title}
              {device === "mobile" && !s.mobile ? " · desktop capture only" : ""}
            </p>
            <div className="flex gap-2">
              <button type="button" disabled={k === 0} onClick={() => setK(k - 1)} aria-label="Previous step" className="grid size-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-lime disabled:opacity-30">
                ←
              </button>
              <button type="button" disabled={k === steps.length - 1} onClick={() => setK(k + 1)} aria-label="Next step" className="grid size-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-lime disabled:opacity-30">
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

