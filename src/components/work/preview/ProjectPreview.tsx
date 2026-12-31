"use client";

import Image from "next/image";
import { useState } from "react";

import { liveLink, type Project, type Shot } from "@/content/projects";
import { stageSizes } from "@/lib/stageSizes";
import { InView } from "@/components/ui/InView";
import { AgentFlow } from "@/components/visuals/AgentFlow";
import { BrowserFrame } from "@/components/visuals/BrowserFrame";
import { HabitTrace } from "@/components/visuals/HabitTrace";
import { PhoneFrame } from "@/components/visuals/PhoneFrame";
import { SchemaDiagram } from "@/components/visuals/SchemaDiagram";
import { SocietyMap } from "@/components/visuals/SocietyMap";
import { Storefront } from "@/components/visuals/Storefront";
import { StudioCollage } from "@/components/visuals/StudioCollage";
import { BeforeAfter } from "@/components/work/case/BeforeAfter";
import { pairs } from "@/components/work/case/BeforeAfterBlock";
import { EndpointMap, TestBreakdown } from "@/components/work/case/HabitsEvidence";
import { Readings } from "@/components/work/case/WebsiteEvidence";

type Ctx = { project: Project; active: boolean; eager: boolean };
type View = { id: string; label: string; caption: string; render: (c: Ctx) => React.ReactNode };

/** Frames keep their shape and never outgrow the stage (see --ph in globals). */
const WIDE = "mx-auto w-full stage:max-w-[calc((var(--ph)-2.25rem)*1.6)]";
const FRAME_SIZES = stageSizes(782, 55, "90vw");

const find = (shots: Shot[], word: string) =>
  shots.find((s) => s.caption.toLowerCase().includes(word)) ?? shots[0];

/** A captured screen of a live project, in a browser frame at its own address. */
function screen(id: string, label: string, word: string, caption: string): View {
  return {
    id,
    label,
    caption,
    render: ({ project, eager }) => {
      const s = find(project.shots, word);
      const host = new URL(liveLink(project)!.href).host;
      return (
        <div className={WIDE}>
          <BrowserFrame src={s.src} alt={s.alt} url={s.url ? `${host}/${s.url}` : host} scrollable={false} eager={eager && id === "dial"} sizes={FRAME_SIZES} />
        </div>
      );
    },
  };
}

/** A desktop capture with a phone capture standing in front of it. */
function Desk({ frame, phone, url, eager, autoScroll = false }: { frame: Shot; phone: Shot; url: string; eager: boolean; autoScroll?: boolean }) {
  return (
    <div className={`${WIDE} relative pb-[8%] pr-[6%]`}>
      <BrowserFrame src={frame.src} alt={frame.alt} url={url} autoScroll={autoScroll} scrollable={false} eager={eager} sizes={stageSizes(735, 52, "86vw")} />
      <PhoneFrame
        src={phone.src}
        alt={phone.alt}
        eager={eager}
        sizes={stageSizes(155, 11, "(min-width: 640px) 19vw, 24vw")}
        className="absolute bottom-0 right-0 w-[21%] rotate-[2deg] transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] max-sm:w-[27%] [[data-active]_&]:-translate-y-[5%] [[data-active]_&]:rotate-[4deg]"
      />
    </div>
  );
}

const CAPTURED = "Captured from the live site, 30 December 2026.";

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
        return <Desk frame={project.fullPage!} phone={find(project.shots, "home on a phone")} url="triax.com.ng" eager={eager} autoScroll />;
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
  simulator: [
    {
      id: "network",
      label: "A year of ties",
      caption: "One real society from the live app, seed “harmattan”, at five days.",
      render: ({ active }) => (
        <div className="mx-auto w-full stage:max-w-[calc((var(--ph)-8.5rem)*1.6)]">
          <SocietyMap compact auto active={active} />
        </div>
      ),
    },
    screen("town", "The town", "the society:", "Day 365 of the same town. " + CAPTURED.replace("site", "app")),
    screen("stories", "Stories", "stories:", "Threads opened and closed only by events on record."),
    {
      id: "mind",
      label: "A mind",
      caption: "One resident's dossier: a decision opened, and what he remembers.",
      render: ({ project }) => (
        <div className="mx-auto grid w-full grid-cols-2 items-start gap-3 sm:gap-5 stage:max-w-[calc(var(--ph)*1.3)]">
          <Still shot={find(project.shots, "one decision")} sizes="(min-width: 1024px) 26vw, 47vw" className="shadow-[0_30px_80px_-30px_var(--shadow-deep)]" />
          <Still shot={find(project.shots, "mind tab")} sizes="(min-width: 1024px) 26vw, 47vw" className="shadow-[0_30px_80px_-30px_var(--shadow-deep)] sm:mt-8" />
        </div>
      ),
    },
    screen("lab", "Laboratory", "laboratory:", "Three copies of the town, 180 days: left alone, a boom, a collapse."),
    screen("paper", "Paper", "paper theme", "The same front page in the light theme."),
    {
      id: "phone",
      label: "Phone",
      caption: "The town, its stories and its network at 390 pixels wide.",
      render: ({ project }) => (
        <Phones shots={project.shots.filter((s) => s.device === "mobile")} label="The Human Nature Simulator on a phone" />
      ),
    },
  ],
  chronos: [
    screen("dial", "The dial", "time navigator", CAPTURED),
    screen("year", "1969", "a year page", "One of 126 year pages."),
    screen("atlas", "Atlas", "atlas:", "84 events placed on a map drawn without a map library."),
    screen("connections", "Connections", "connections:", "161 entries, 396 links, each with its stated reason."),
    screen("what-if", "What if", "the fork", "A solid line for the record, a dashed one for what never happened."),
    screen("africa", "Africa", "africa through time", "Five thousand years of African history on one time band."),
    {
      id: "phone",
      label: "Phone",
      caption: "The dial, a year and the Atlas at 390 pixels wide.",
      render: ({ project }) => <Phones shots={project.shots.filter((s) => s.device === "mobile")} label="Chronos on a phone" />,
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
      caption: `The live demo: sample data, simulated payments. ${CAPTURED}`,
      render: ({ project, eager }) => (
        <div className="mx-auto w-full stage:max-w-[calc(var(--ph)*1.5)]">
          <Storefront shots={project.shots} eager={eager} />
        </div>
      ),
    },
    screen("product", "Product", "product page", "Options carry their own price and stock."),
    screen("cart", "Cart", "cart:", "Two items and a promo code. The server sets every figure."),
    screen("compare", "Compare", "compare:", "Up to four products, side by side."),
    screen("admin", "Admin", "admin dashboard", "Open to any visitor, read-only. The server refuses every write."),
    screen("inventory", "Inventory", "inventory:", "Every stock change is recorded with its reason."),
    {
      id: "phone",
      label: "Phone",
      caption: "Home, a listing and a product at 390 pixels wide.",
      render: ({ project }) => (
        <Phones shots={project.shots.filter((s) => s.device === "mobile")} label="Tech Shop on a phone" />
      ),
    },
    screen("dark", "Dark", "dark theme", "The shop's own dark theme."),
  ],
  cent: [
    {
      id: "overview",
      label: "Home",
      caption: "The live store, ahead of launch. Captured 31 December 2026.",
      render: ({ project, eager }) => (
        <Desk frame={project.shots[0]} phone={find(project.shots, "home on a phone")} url="centmirahq.vercel.app" eager={eager} />
      ),
    },
    screen("shop", "Shop", "shop:", "Two pieces, laid out as a lookbook rather than a sparse grid."),
    screen("piece", "A piece", "product:", "No sizes yet, so it is coming soon, with a sign-up in place of the buy button."),
    screen("story", "Story", "our story", "The label's own words, colours and photographs."),
    screen("help", "Help", "help:", "How ordering works, in four steps."),
    screen("admin", "Back office", "back office: products", "Fifteen screens for running the store. Signed in as the owner."),
    {
      id: "phone",
      label: "Phone",
      caption: "Home, the shop, a piece and the story at 390 pixels wide.",
      render: ({ project }) => (
        <Phones shots={project.shots.filter((s) => s.device === "mobile")} label="Cent Mira on a phone" />
      ),
    },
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
