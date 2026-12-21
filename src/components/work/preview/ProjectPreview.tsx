"use client";

import Image from "next/image";
import { useState } from "react";

import type { Project, Shot } from "@/content/projects";
import { stageSizes } from "@/lib/stageSizes";
import { InView } from "@/components/ui/InView";
import { AgentFlow } from "@/components/visuals/AgentFlow";
import { BrowserFrame } from "@/components/visuals/BrowserFrame";
import { HabitTrace } from "@/components/visuals/HabitTrace";
import { PhoneFrame } from "@/components/visuals/PhoneFrame";
import { SchemaDiagram } from "@/components/visuals/SchemaDiagram";
import { Storefront } from "@/components/visuals/Storefront";
import { StudioCollage } from "@/components/visuals/StudioCollage";
import { BeforeAfter } from "@/components/work/case/BeforeAfter";
import { pairs } from "@/components/work/case/BeforeAfterBlock";
import { EndpointMap, TestBreakdown } from "@/components/work/case/HabitsEvidence";
import { shopSteps } from "@/components/work/case/shopSteps";
import { Readings } from "@/components/work/case/WebsiteEvidence";

type Ctx = { project: Project; active: boolean; eager: boolean };
type View = { id: string; label: string; caption: string; render: (c: Ctx) => React.ReactNode };

/** Frames keep their shape and never outgrow the stage (see --ph in globals). */
const WIDE = "mx-auto w-full stage:max-w-[calc((var(--ph)-2.25rem)*1.6)]";
const FRAME_SIZES = stageSizes(782, 55, "90vw");
const LOCAL = "127.0.0.1 · local demo";

const find = (shots: Shot[], word: string) =>
  shots.find((s) => s.caption.toLowerCase().includes(word)) ?? shots[0];

function shopView(name: string, label: string, caption: string): View {
  const step = shopSteps.find((s) => s.name === name)!;
  return {
    id: label.toLowerCase(),
    label,
    caption,
    render: () => (
      <div className={WIDE}>
        <BrowserFrame src={step.desktop.src} alt={step.desktop.alt} url={LOCAL} scrollable={false} sizes={FRAME_SIZES} />
      </div>
    ),
  };
}

/**
 * What each project can show on the home page. Everything here is genuine:
 * captured screens, approved stills, or diagrams drawn from the code.
 */
const views: Record<Exclude<Project["id"], "agent">, View[]> = {
  website: [
    {
      id: "desktop",
      label: "Desktop",
      caption: "triax.com.ng, captured whole on 18 December 2026.",
      render: ({ project, eager }) => {
        const full = project.fullPage!;
        const phone = find(project.shots, "home on a phone");
        return (
          <div className={`${WIDE} relative pb-[8%] pr-[6%]`}>
            <BrowserFrame src={full.src} alt={full.alt} url="triax.com.ng" autoScroll scrollable={false} eager={eager} sizes={stageSizes(735, 52, "86vw")} />
            <PhoneFrame
              src={phone.src}
              alt={phone.alt}
              eager={eager}
              sizes={stageSizes(155, 11, "(min-width: 640px) 19vw, 24vw")}
              className="absolute bottom-0 right-0 w-[21%] rotate-[2deg] transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] max-sm:w-[27%] [[data-active]_&]:-translate-y-[5%] [[data-active]_&]:rotate-[4deg]"
            />
          </div>
        );
      },
    },
    {
      id: "phone",
      label: "Phone",
      caption: "Home, products and about at 390 pixels wide.",
      render: ({ project }) => (
        <Phones shots={project.shots.filter((s) => s.device === "mobile")} label="Triax website on a phone" />
      ),
    },
    {
      id: "before-after",
      label: "Inherited → now",
      caption: "",
      render: () => (
        <div className="mx-auto w-full stage:max-w-[calc((var(--ph)-6rem)*1.6)]">
          <BeforeAfter
            compact
            pairs={pairs}
            sizes={FRAME_SIZES}
            note="Left: the repository's first commit, run locally. It shows the code I took over, not the live site on that date."
          />
        </div>
      ),
    },
    {
      id: "speed",
      label: "Speed",
      caption: "From the project's own reports. Lab figures, not visitor data.",
      render: () => (
        <Sheet>
          <InView>
            <p className="eyebrow">Before the revamp → after</p>
            <Readings className="mt-8 space-y-8" />
          </InView>
        </Sheet>
      ),
    },
  ],
  studio: [
    {
      id: "desk",
      label: "The desk",
      caption: "Approved stills only. The films are not published.",
      render: ({ project, eager }) => (
        <div className="mx-auto w-full stage:max-w-[calc(var(--ph)*1.42)]">
          <StudioCollage shots={project.shots} eager={eager} />
        </div>
      ),
    },
    {
      id: "storyboards",
      label: "Storyboards",
      caption: "Episode 004: three storyboard frames, drawn by the engine.",
      render: ({ project }) => {
        const boards = ["compound", "emeka", "mama bisi"].map((w) => find(project.shots, w));
        return (
          <div className="mx-auto grid w-full grid-cols-2 gap-2 stage:max-w-[calc(var(--ph)*1.14)]">
            {boards.map((s, i) => (
              <Still
                key={s.caption}
                shot={s}
                className={i === 0 ? "col-span-2" : ""}
                sizes={i === 0 ? "(min-width: 1024px) 45vw, 94vw" : "(min-width: 1024px) 23vw, 47vw"}
              />
            ))}
          </div>
        );
      },
    },
    {
      id: "cast",
      label: "Cast",
      caption: "The approved cast sheet, and twelve emotions per character.",
      render: ({ project }) => <Pair a={find(project.shots, "line-up")} b={find(project.shots, "expression")} />,
    },
    {
      id: "mascot",
      label: "Mascot",
      caption: "Kaabi: the turnaround sheet, and the four directions it came from.",
      render: ({ project }) => <Pair a={find(project.shots, "turnaround")} b={find(project.shots, "four concept")} />,
    },
    {
      id: "set",
      label: "Set",
      caption: "A location built as code, with the cast placed for scale.",
      render: ({ project }) => (
        <div className="mx-auto w-full stage:max-w-[calc(var(--ph)*1.7)]">
          <Still shot={find(project.shots, "set preview")} sizes={FRAME_SIZES} />
        </div>
      ),
    },
  ],
  shop: [
    {
      id: "overview",
      label: "Overview",
      caption: "A local copy on demo data. Not deployed.",
      render: ({ project, eager }) => (
        <div className="mx-auto w-full stage:max-w-[calc(var(--ph)*1.5)]">
          <Storefront shots={project.shots} eager={eager} />
        </div>
      ),
    },
    shopView("Product", "Product", "One item, with price and live stock. Local demo data."),
    shopView("Cart", "Cart", "Two demo items and a demo address. Totals come from the server."),
    shopView("Checkout handover", "Checkout", "The order holds its stock for 30 minutes. No payment provider was connected."),
    shopView("Admin", "Admin", "The back office. Revenue is zero because nothing was paid."),
    {
      id: "phone",
      label: "Phone",
      caption: "Catalogue and product page on a phone. Local demo data.",
      render: ({ project }) => (
        <Phones shots={project.shots.filter((s) => s.device === "mobile")} label="Tech Shop on a phone" />
      ),
    },
    shopView("Dark mode", "Dark", "The same catalogue in the shop's own dark theme."),
  ],
  habits: [
    {
      id: "trace",
      label: "Request trace",
      caption: "Drawn from the real middleware chain. There is no frontend.",
      render: ({ active }) => <HabitTrace auto active={active} />,
    },
    {
      id: "schema",
      label: "Schema",
      caption: "PostgreSQL, transcribed from the eight migrations.",
      render: () => <SchemaDiagram compact />,
    },
    {
      id: "endpoints",
      label: "Endpoints",
      caption: "The whole surface of the API, by resource.",
      render: () => (
        <Sheet>
          <EndpointMap compact />
        </Sheet>
      ),
    },
    {
      id: "tests",
      label: "Tests",
      caption: "Counted in the repository.",
      render: () => (
        <Sheet>
          <TestBreakdown compact />
        </Sheet>
      ),
    },
  ],
};

/**
 * A project's preview on the home page: one large view at a time, with a row
 * of others to switch to. Only the chosen view is mounted, so hidden views
 * load no images.
 */
export function ProjectPreview({
  project,
  active = true,
  eager = false,
}: {
  project: Project;
  active?: boolean;
  eager?: boolean;
}) {
  if (project.id === "agent") {
    return (
      <div className="preview-body grid grid-cols-1 items-center">
        <div className="fit-short min-w-0">
          <AgentFlow compact active={active} />
        </div>
      </div>
    );
  }
  return <Switcher list={views[project.id]} project={project} active={active} eager={eager} />;
}

function Switcher({ list, project, active, eager }: Ctx & { list: View[] }) {
  const [id, setId] = useState<string | null>(null);
  const view = list.find((v) => v.id === id) ?? list[0];
  const text = project.id === "habits" || view.id === "speed";

  return (
    <div>
      <div className="preview-body grid grid-cols-1 items-center">
        <div key={view.id} className={`min-w-0 ${id ? "preview-swap" : ""} ${text ? "fit-short" : ""}`}>
          {view.render({ project, active, eager })}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line pt-1.5">
        <div role="group" aria-label={`${project.title}: preview`} className="-mx-2 flex flex-wrap">
          {list.map((v) => (
            <button
              key={v.id}
              type="button"
              data-cursor-free
              aria-pressed={v.id === view.id}
              onClick={() => setId(v.id)}
              className={`relative min-h-9 px-2 font-mono text-[11px] transition-colors max-lg:min-h-11 ${
                v.id === view.id ? "text-ivory" : "text-mute hover:text-ivory"
              }`}
            >
              {v.label}
              <span
                aria-hidden
                className={`absolute inset-x-2 bottom-1 h-px origin-left bg-lime transition-transform duration-500 ease-[var(--ease-out-expo)] max-lg:bottom-2 ${
                  v.id === view.id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </div>
        <p className="min-h-4 text-[12px] leading-snug text-mute">{view.caption}</p>
      </div>
    </div>
  );
}

function Sheet({ children }: { children: React.ReactNode }) {
  return <div className="rounded-[3px] border border-line bg-ink-2 p-5 md:p-7">{children}</div>;
}

function Still({ shot, sizes, className = "" }: { shot: Shot; sizes: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[3px] border border-line-strong bg-ink-3 ${className}`}>
      <Image src={shot.src} alt={shot.alt} placeholder="blur" sizes={sizes} className="h-auto w-full" />
    </div>
  );
}

/** Two sheets: overlapped on wide screens, stacked full width on a phone. */
function Pair({ a, b }: { a: Shot; b: Shot }) {
  const sheet = "shadow-[0_30px_80px_-30px_var(--shadow-deep)]";
  return (
    <div className="mx-auto w-full stage:max-w-[calc(var(--ph)*1.32)]">
      <Still shot={a} sizes="(min-width: 1024px) 40vw, 94vw" className={`${sheet} sm:w-[72%]`} />
      <Still
        shot={b}
        sizes="(min-width: 1024px) 40vw, 94vw"
        className={`${sheet} relative mt-2 sm:-mt-[20%] sm:ml-auto sm:w-[68%]`}
      />
    </div>
  );
}

/** Phone captures: side by side on wide screens, a swipeable strip on phones. */
function Phones({ shots, label }: { shots: Shot[]; label: string }) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-6 outline-offset-[-2px] sm:mx-0 sm:justify-center sm:gap-6 sm:px-0 sm:pt-6"
    >
      {shots.map((s, i) => (
        <PhoneFrame
          key={s.caption}
          src={s.src}
          alt={s.alt}
          sizes="(min-width: 1024px) 18vw, (min-width: 640px) 28vw, 64vw"
          className={`w-[64vw] max-w-[17rem] shrink-0 snap-center sm:w-[28%] stage:w-[calc((var(--ph)-4rem)*0.45)] ${i % 2 ? "sm:-translate-y-5" : ""}`}
        />
      ))}
    </div>
  );
}
