"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { projects, type ProjectId } from "@/content/projects";
import { skills, tiers, type Skill, type Tier } from "@/content/expertise";

type Pid = ProjectId | "mykaab-app";
type Selection = { kind: "skill"; name: string } | { kind: "project"; id: Pid } | null;

const rows: { id: Pid; index: string; title: string; href: string; note: string }[] = [
  ...projects.map((p) => ({ id: p.id as Pid, index: p.index, title: p.title, href: `/work/${p.slug}`, note: p.status })),
  { id: "mykaab-app", index: "··", title: "MyKaab rider and driver apps", href: "/#journey", note: "UI redesign · in the journey" },
];

const tierStyle: Record<Tier, string> = {
  production: "border-line-strong",
  built: "border-line-strong",
  foundations: "border-dashed border-line-strong",
};

/**
 * Skills and projects, linked by evidence. Selecting a skill lights the
 * projects whose code uses it (with drawn connectors on wide screens);
 * selecting a project lights its skills. Phones get collapsible tiers and a
 * bottom sheet. The full matrix stays available as a table.
 */
export function EvidenceMap({ table }: { table: React.ReactNode }) {
  const [sel, setSel] = useState<Selection>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<string[]>([]);

  const selectedSkill = sel?.kind === "skill" ? skills.find((s) => s.name === sel.name) : undefined;
  const litProjects = new Set<Pid>(
    selectedSkill ? selectedSkill.projects : sel?.kind === "project" ? [sel.id] : [],
  );
  const litSkills = new Set(
    sel?.kind === "project" ? skills.filter((s) => s.projects.includes(sel.id)).map((s) => s.name)
    : selectedSkill ? [selectedSkill.name] : [],
  );

  const toggleSkill = (name: string) =>
    setSel((s) => (s?.kind === "skill" && s.name === name ? null : { kind: "skill", name }));
  const toggleProject = (id: Pid) =>
    setSel((s) => (s?.kind === "project" && s.id === id ? null : { kind: "project", id }));

  // Connectors from the selected skill to its projects (wide screens only).
  useLayoutEffect(() => {
    const root = wrap.current;
    if (!root || !selectedSkill || !window.matchMedia("(min-width: 64rem)").matches) {
      setPaths([]);
      return;
    }
    const draw = () => {
      const base = root.getBoundingClientRect();
      const chip = root.querySelector<HTMLElement>(`[data-skill="${CSS.escape(selectedSkill.name)}"]`);
      if (!chip) return setPaths([]);
      const c = chip.getBoundingClientRect();
      const x1 = c.right - base.left;
      const y1 = c.top + c.height / 2 - base.top;
      setPaths(
        selectedSkill.projects.flatMap((id) => {
          const row = root.querySelector<HTMLElement>(`[data-row="${id}"]`);
          if (!row) return [];
          const r = row.getBoundingClientRect();
          const x2 = r.left - base.left - 6;
          const y2 = r.top + r.height / 2 - base.top;
          const mx = x1 + (x2 - x1) * 0.55;
          return [`M${x1 + 4} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`];
        }),
      );
    };
    draw();
    window.addEventListener("resize", draw);
    window.addEventListener("scroll", draw, { passive: true });
    return () => {
      window.removeEventListener("resize", draw);
      window.removeEventListener("scroll", draw);
    };
  }, [selectedSkill]);

  // Wide screens show every tier; phones start with only the first open.
  useEffect(() => {
    if (!window.matchMedia("(min-width: 64rem)").matches) return;
    wrap.current?.querySelectorAll<HTMLDetailsElement>("details[data-tier]").forEach((d) => (d.open = true));
  }, []);

  // Escape clears the selection.
  useEffect(() => {
    if (!sel) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sel]);

  const summary = selectedSkill
    ? `${selectedSkill.name}: ${
        selectedSkill.projects.length
          ? `used in ${selectedSkill.projects.length} project${selectedSkill.projects.length > 1 ? "s" : ""}`
          : selectedSkill.note ?? "no project yet"
      }`
    : sel?.kind === "project"
      ? `${rows.find((r) => r.id === sel.id)?.title}: ${litSkills.size} skills`
      : "";

  return (
    <div ref={wrap} className="relative">
      {/* Connectors */}
      <svg aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block">
        {paths.map((d, k) => (
          <path key={`${sel && "name" in sel ? sel.name : ""}-${k}`} d={d} pathLength={1} className="evidence-link fill-none stroke-lime/70" strokeWidth={1} />
        ))}
      </svg>

      <p aria-live="polite" className="sr-only">
        {summary}
      </p>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Skills, by how far they have gone */}
        <div className="space-y-4 lg:col-span-7 lg:space-y-10">
          {tiers.map((t) => {
            const list = skills.filter((s) => s.tier === t.id);
            return (
              <details key={t.id} open={t.id === "production"} className="group/tier border-t border-line pt-5 lg:border-0 lg:pt-0" data-tier={t.id}>
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 lg:pointer-events-none lg:cursor-default [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="font-display text-2xl tracking-tight">{t.label}</span>
                    <span className="ml-3 font-mono text-[11px] text-mute">{list.length}</span>
                  </span>
                  <span aria-hidden className="font-mono text-mute transition-transform duration-300 group-open/tier:rotate-45 lg:hidden">+</span>
                </summary>
                <p className="mt-2 text-sm text-mute">
                  {t.description}
                  {t.id === "foundations" && " Not presented as production expertise."}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {list.map((s) => (
                    <li key={s.name}>
                      <SkillChip
                        skill={s}
                        border={tierStyle[t.id]}
                        on={litSkills.has(s.name)}
                        dim={!!sel && !litSkills.has(s.name)}
                        pressed={sel?.kind === "skill" && sel.name === s.name}
                        onClick={() => toggleSkill(s.name)}
                      />
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </div>

        {/* Projects: the evidence */}
        <div className="lg:col-span-5 lg:col-start-8">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            <div className="flex items-baseline justify-between border-b border-line pb-3">
              <p className="eyebrow">Where it&rsquo;s used</p>
              <button
                type="button"
                onClick={() => setSel(null)}
                className={`font-mono text-[11px] text-mute transition-opacity hover:text-ivory ${sel ? "opacity-100" : "pointer-events-none opacity-0"}`}
                tabIndex={sel ? 0 : -1}
              >
                Clear ×
              </button>
            </div>
            <ul>
              {rows.map((r) => {
                const lit = litProjects.has(r.id);
                const count = skills.filter((s) => s.projects.includes(r.id)).length;
                return (
                  <li
                    key={r.id}
                    data-row={r.id}
                    className={`flex items-center gap-3 border-b border-line transition-opacity duration-300 ${sel && !lit ? "opacity-35" : ""}`}
                  >
                    <button
                      type="button"
                      aria-pressed={sel?.kind === "project" && sel.id === r.id}
                      onClick={() => toggleProject(r.id)}
                      className="flex min-w-0 flex-1 items-baseline gap-4 py-4 text-left"
                    >
                      <span className={`font-mono text-[11px] ${lit ? "text-lime" : "text-mute"}`}>{r.index}</span>
                      <span className="min-w-0">
                        <span className={`block truncate text-[15px] transition-colors ${lit ? "text-ivory" : "text-ivory-2"}`}>{r.title}</span>
                        <span className="mt-0.5 block truncate font-mono text-[10.5px] text-mute">
                          {count} skills · {r.note}
                        </span>
                      </span>
                    </button>
                    <Link href={r.href} className="shrink-0 py-4 pl-2 font-mono text-[11px] text-mute transition-colors hover:text-lime" aria-label={`${r.title}${r.id === "mykaab-app" ? " in the journey" : " case study"}`}>
                      →
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 hidden text-sm leading-relaxed text-mute lg:block">
              {selectedSkill
                ? selectedSkill.note ?? "Lit rows are the projects whose code uses it."
                : sel?.kind === "project"
                  ? "Its skills are lit on the left."
                  : "Select a skill to see the projects that prove it, or a project to see its stack."}
            </p>
          </div>
        </div>
      </div>

      {/* Phones: the evidence for the selected skill in a bottom sheet. */}
      <div
        className={`fixed inset-x-3 bottom-3 z-40 rounded-xl border border-line-strong bg-ink-2/95 p-4 shadow-[0_20px_60px_-10px_var(--shadow-deep)] backdrop-blur transition-[transform,opacity] duration-500 ease-[var(--ease-out-expo)] lg:hidden ${
          selectedSkill ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[120%] opacity-0"
        }`}
        aria-hidden={!selectedSkill}
      >
        {selectedSkill && (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">{tiers.find((t) => t.id === selectedSkill.tier)?.label}</p>
                <p className="mt-1 font-display text-xl">{selectedSkill.name}</p>
              </div>
              <button type="button" onClick={() => setSel(null)} className="-m-2 grid size-10 place-items-center text-mute" aria-label="Close">
                ×
              </button>
            </div>
            {selectedSkill.projects.length ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {selectedSkill.projects.map((id) => {
                  const r = rows.find((x) => x.id === id)!;
                  return (
                    <li key={id}>
                      <Link href={r.href} className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-2 text-xs font-medium text-ink">
                        {r.title} <span aria-hidden>→</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-mute">{selectedSkill.note}</p>
            )}
          </>
        )}
      </div>

      <details className="group/table mt-14 border-t border-line pt-5">
        <summary className="inline-flex cursor-pointer list-none items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-mute hover:text-ivory [&::-webkit-details-marker]:hidden">
          <span aria-hidden className="transition-transform duration-300 group-open/table:rotate-90">›</span>
          View everything as a table
        </summary>
        <div className="mt-8">{table}</div>
      </details>
    </div>
  );
}

function SkillChip({
  skill,
  border,
  on,
  dim,
  pressed,
  onClick,
}: {
  skill: Skill;
  border: string;
  on: boolean;
  dim: boolean;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      data-skill={skill.name}
      aria-pressed={pressed}
      onClick={onClick}
      className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] transition-[background-color,border-color,color,opacity] duration-300 ${
        on ? "border-lime bg-lime text-ink" : `${border} text-ivory-2 hover:border-ivory/60 hover:text-ivory`
      } ${dim ? "opacity-40" : ""}`}
    >
      {skill.name}
      {skill.projects.length > 0 && (
        <span aria-hidden className={`font-mono text-[10px] ${on ? "text-ink/70" : "text-mute"}`}>
          {skill.projects.length}
        </span>
      )}
      {skill.tier === "foundations" && skill.note === "Exploring" && (
        <span className={`font-mono text-[9.5px] uppercase tracking-[0.12em] ${on ? "text-ink/70" : "text-ember"}`}>exploring</span>
      )}
    </button>
  );
}
