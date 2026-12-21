"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import { skills, tiers, type Skill, type Tier } from "@/content/expertise";
import { evidenceRows as rows } from "./evidenceRows";

const short: Record<Tier, string> = { production: "Production", built: "Built", foundations: "Foundations" };

/**
 * The evidence map for phones and tablets, turned on its side: one column,
 * read top to bottom. Every skill already names the projects behind it;
 * opening one draws the branch to each project and says what the code there
 * does. The same map can be read from the projects' side.
 */
export function EvidenceList() {
  const [by, setBy] = useState<"skill" | "project">("skill");
  const [tier, setTier] = useState<Tier>("production");
  const [open, setOpen] = useState<string | null>("PostgreSQL");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = tiers.find((t) => t.id === tier)!;
  const toggle = (id: string) => setOpen((v) => (v === id ? null : id));

  const onTabKey = (e: React.KeyboardEvent) => {
    const i = tiers.findIndex((t) => t.id === tier);
    const to =
      e.key === "ArrowRight" ? (i + 1) % tiers.length
      : e.key === "ArrowLeft" ? (i + tiers.length - 1) % tiers.length
      : e.key === "Home" ? 0
      : e.key === "End" ? tiers.length - 1
      : null;
    if (to === null) return;
    e.preventDefault();
    setTier(tiers[to].id);
    tabs.current[to]?.focus();
  };

  return (
    <div>
      <div role="group" aria-label="Read the evidence by" className="grid grid-cols-2 rounded-full border border-line-strong p-1 sm:max-w-[22rem]">
        {(["skill", "project"] as const).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={by === v}
            onClick={() => {
              setBy(v);
              setOpen(v === "project" ? rows[0].id : null);
            }}
            className={`min-h-11 rounded-full text-sm transition-colors ${by === v ? "bg-ivory text-ink" : "text-ivory-2"}`}
          >
            By {v}
          </button>
        ))}
      </div>

      {by === "skill" ? (
        <>
          <div role="tablist" aria-label="How far each skill has gone" onKeyDown={onTabKey} className="mt-7 grid grid-cols-3 border-b border-line">
            {tiers.map((t, i) => {
              const on = t.id === tier;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tier-${t.id}`}
                  aria-selected={on}
                  aria-controls="tier-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setTier(t.id)}
                  className={`relative min-h-14 pb-3 text-left outline-offset-[-2px] transition-colors ${on ? "text-ivory" : "text-mute"}`}
                >
                  <span className="block text-[13px] leading-tight min-[360px]:text-sm">{short[t.id]}</span>
                  <span className={`mt-1 block font-mono text-[11px] ${on ? "text-lime" : ""}`}>
                    {skills.filter((s) => s.tier === t.id).length} skills
                  </span>
                  <span aria-hidden className={`absolute inset-x-0 -bottom-px h-0.5 origin-left bg-lime transition-transform duration-500 ease-[var(--ease-out-expo)] ${on ? "scale-x-100" : "scale-x-0"}`} />
                </button>
              );
            })}
          </div>

          <div role="tabpanel" id="tier-panel" aria-labelledby={`tier-${tier}`}>
            <p className="py-5 text-sm leading-relaxed text-ivory-2">
              {current.description}
              {tier === "foundations" && " Not presented as production expertise."}
            </p>
            <ul className="border-t border-line">
              {skills
                .filter((s) => s.tier === tier)
                .map((s) => (
                  <SkillRow key={s.name} skill={s} open={open === s.name} onToggle={() => toggle(s.name)} />
                ))}
            </ul>
          </div>
        </>
      ) : (
        <ul className="mt-7 border-t border-line">
          {rows.map((r) => {
            const list = skills.filter((s) => s.projects.includes(r.id));
            const on = open === r.id;
            return (
              <li key={r.id} className="border-b border-line">
                <Head
                  id={`by-${r.id}`}
                  open={on}
                  onToggle={() => toggle(r.id)}
                  lead={r.index}
                  title={r.title}
                  sub={`${list.length} skill${list.length === 1 ? "" : "s"} · ${r.note}`}
                />
                {on && (
                  <div id={`by-${r.id}`} className="evidence-open pb-6">
                    <ul className="ml-2 border-l border-lime/70">
                      {list.map((s) => (
                        <Branch key={s.name} title={s.name} body={s.evidence?.[r.id]} />
                      ))}
                    </ul>
                    <Link href={r.href} className="ml-2 mt-4 inline-flex min-h-11 items-center gap-3 text-sm text-lime">
                      {r.id === "mykaab-app" ? "See it in the journey" : "Read the case study"}
                      <span className="sr-only">: {r.title}</span>
                      <span aria-hidden>→</span>
                    </Link>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function SkillRow({ skill: s, open, onToggle }: { skill: Skill; open: boolean; onToggle: () => void }) {
  const used = rows.filter((r) => s.projects.includes(r.id));
  // Foundations have a note instead of projects: nothing to open.
  if (!used.length) {
    return (
      <li className="border-b border-line py-4">
        <p className="text-base text-ivory">{s.name}</p>
        <p className="mt-0.5 text-[13px] text-mute">{s.note}</p>
      </li>
    );
  }
  const id = `skill-${s.name.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <li className="border-b border-line">
      <Head id={id} open={open} onToggle={onToggle} title={s.name} sub={used.map((r) => r.short).join(" · ")} />
      {open && (
        <ul id={id} className="evidence-open mb-5 ml-2 border-l border-lime/70">
          {used.map((r) => (
            <Branch key={r.id} index={r.index} title={r.title} body={s.evidence?.[r.id]} href={r.href} />
          ))}
        </ul>
      )}
    </li>
  );
}

function Head({
  id,
  open,
  onToggle,
  lead,
  title,
  sub,
}: {
  id: string;
  open: boolean;
  onToggle: () => void;
  lead?: string;
  title: string;
  sub: string;
}) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={open ? id : undefined}
      onClick={onToggle}
      className="flex min-h-16 w-full items-center gap-4 py-3 text-left outline-offset-[-2px]"
    >
      {lead && <span className={`shrink-0 font-mono text-[11px] ${open ? "text-lime" : "text-mute"}`}>{lead}</span>}
      <span className="min-w-0 flex-1">
        <span className={`block text-base leading-snug transition-colors ${open ? "text-lime" : "text-ivory"}`}>{title}</span>
        <span className="mt-0.5 block text-[13px] leading-snug text-mute">{sub}</span>
      </span>
      <span
        aria-hidden
        className={`grid size-7 shrink-0 place-items-center rounded-full border font-mono transition-[transform,background-color,border-color,color] duration-300 ${
          open ? "rotate-45 border-lime bg-lime text-ink" : "border-line-strong text-ivory-2"
        }`}
      >
        +
      </span>
    </button>
  );
}

/** One branch off the vertical line: where the skill was used, and for what. */
function Branch({ index, title, body, href }: { index?: string; title: string; body?: string; href?: string }) {
  const inner = (
    <>
      <span aria-hidden className="absolute left-0 top-[1.35rem] h-px w-4 bg-lime/70" />
      <span className="flex items-baseline gap-2.5 text-[15px] text-ivory">
        {index && <span className="font-mono text-[11px] text-lime">{index}</span>}
        <span className="min-w-0 flex-1">{title}</span>
        {href && <span aria-hidden className="text-lime">→</span>}
      </span>
      {body && <span className="mt-1 block text-[13.5px] leading-relaxed text-ivory-2">{body}</span>}
    </>
  );
  return (
    <li>
      {href ? (
        <Link href={href} className="relative block py-2.5 pl-7">
          {inner}
        </Link>
      ) : (
        <div className="relative py-2.5 pl-7">{inner}</div>
      )}
    </li>
  );
}
