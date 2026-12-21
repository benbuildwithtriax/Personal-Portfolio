"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { skills, tiers, type EvidenceId, type Skill, type Tier } from "@/content/expertise";
import { EvidenceList } from "./EvidenceList";
import { evidenceRows as rows } from "./evidenceRows";

type Selection = { kind: "skill"; name: string } | { kind: "project"; id: EvidenceId } | null;

const tierStyle: Record<Tier, string> = {
  production: "border-line-strong",
  built: "border-line-strong",
  foundations: "border-dashed border-line-strong",
};

/**
 * Skills and projects, linked by evidence. Selecting a skill lights the
 * projects whose code uses it (with drawn connectors on wide screens);
 * selecting a project lights its skills. Narrow screens get EvidenceList, the
 * same map as a single column. The full matrix stays available as a table.
 */
export function EvidenceMap({ table }: { table: React.ReactNode }) {
  return (
    <div>
      <div className="lg:hidden">
        <EvidenceList />
      </div>
      <div className="hidden lg:block">
        <WideMap />
      </div>
      <details className="group/table mt-14 border-t border-line pt-3">
        <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-2 hover:text-ivory [&::-webkit-details-marker]:hidden">
          <span aria-hidden className="transition-transform duration-300 group-open/table:rotate-90">›</span>
          View everything as a table
        </summary>
        <div className="mt-6">{table}</div>
      </details>
    </div>
  );
}

function WideMap() {
  const [sel, setSel] = useState<Selection>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<string[]>([]);

  const selectedSkill = sel?.kind === "skill" ? skills.find((s) => s.name === sel.name) : undefined;
  const litProjects = new Set<EvidenceId>(
    selectedSkill ? selectedSkill.projects : sel?.kind === "project" ? [sel.id] : [],
  );
  const litSkills = new Set(
    sel?.kind === "project" ? skills.filter((s) => s.projects.includes(sel.id)).map((s) => s.name)
    : selectedSkill ? [selectedSkill.name] : [],
  );

  const toggleSkill = (name: string) =>
    setSel((s) => (s?.kind === "skill" && s.name === name ? null : { kind: "skill", name }));
  const toggleProject = (id: EvidenceId) =>
    setSel((s) => (s?.kind === "project" && s.id === id ? null : { kind: "project", id }));

  // Connectors from the selected skill to its projects (wide screens only).
  useLayoutEffect(() => {
    const root = wrap.current;
    if (!root || !selectedSkill || !root.offsetWidth) {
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
      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
        {paths.map((d, k) => (
          <path key={`${sel && "name" in sel ? sel.name : ""}-${k}`} d={d} pathLength={1} className="evidence-link fill-none stroke-lime/70" strokeWidth={1} />
        ))}
      </svg>

      <p aria-live="polite" className="sr-only">
        {summary}
      </p>

      <div className="grid grid-cols-12 gap-10">
        {/* Skills, by how far they have gone */}
        <div className="col-span-7 space-y-10">
          {tiers.map((t) => {
            const list = skills.filter((s) => s.tier === t.id);
            return (
              <div key={t.id}>
                <h3>
                  <span className="font-display text-2xl tracking-tight">{t.label}</span>
                  <span className="ml-3 font-mono text-[11px] text-mute">{list.length}</span>
                </h3>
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
              </div>
            );
          })}
        </div>

        {/* Projects: the evidence */}
        <div className="col-span-5 col-start-8">
          <div className="sticky top-[calc(var(--nav-h)+2rem)]">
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
                        {selectedSkill?.evidence?.[r.id] ? (
                          <span className="mt-0.5 block text-[13px] leading-snug text-ivory-2">{selectedSkill.evidence[r.id]}</span>
                        ) : (
                          <span className="mt-0.5 block truncate font-mono text-[10.5px] text-mute">
                            {count} skill{count === 1 ? "" : "s"} · {r.note}
                          </span>
                        )}
                      </span>
                    </button>
                    <Link href={r.href} className="shrink-0 py-4 pl-2 font-mono text-[11px] text-mute transition-colors hover:text-lime" aria-label={`${r.title}${r.id === "mykaab-app" ? " in the journey" : " case study"}`}>
                      →
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-mute">
              {selectedSkill
                ? selectedSkill.note ?? "Lit rows are the projects whose code uses it, and what it does there."
                : sel?.kind === "project"
                  ? "Its skills are lit on the left."
                  : "Select a skill to see the projects that prove it, or a project to see its stack."}
            </p>
          </div>
        </div>
      </div>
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
