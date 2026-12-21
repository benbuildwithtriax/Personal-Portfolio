"use client";

import { useState } from "react";

import { matrixColumns, skills, tiers, type Skill } from "@/content/expertise";

type ColId = (typeof matrixColumns)[number]["id"];

export function EvidenceMatrix() {
  const [picked, setPicked] = useState<ColId | null>(null);
  const [hover, setHover] = useState<ColId | null>(null);
  const col = hover ?? picked;
  const [row, setRow] = useState<string | null>(null);

  const dimRow = (s: Skill) =>
    (col !== null && !s.projects.includes(col)) || (row !== null && row !== s.name);
  const dimCol = (c: ColId) => col !== null && col !== c;

  return (
    <div>
      {/* On phones, choosing a project filters the rows; wider, it dims the rest. */}
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Highlight the skills used in a project">
        {matrixColumns.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={picked === c.id}
            onClick={() => setPicked((v) => (v === c.id ? null : c.id))}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHover(c.id)}
            onPointerLeave={() => setHover(null)}
            className={`min-h-9 rounded-full border px-4 font-mono text-xs max-lg:min-h-11 transition-colors duration-300 ${
              col === c.id
                ? "border-lime bg-lime text-ink"
                : "border-line-strong text-ivory-2 hover:border-ivory"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <table className="w-full border-collapse text-left">
        <caption className="sr-only">
          Skills by evidence tier, with the projects where each is used in code
        </caption>
        <thead className="hidden md:table-header-group">
          <tr className="border-b border-line">
            <th scope="col" className="py-3 pr-4 font-mono text-xs font-normal text-mute">
              Skill
            </th>
            {matrixColumns.map((c) => (
              <th
                key={c.id}
                scope="col"
                className={`w-[8.5%] px-1 py-3 text-center font-mono text-[11px] font-normal transition-opacity duration-300 ${
                  dimCol(c.id) ? "opacity-30" : "text-mute"
                }`}
              >
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        {tiers.map((tier) => (
          <tbody
            key={tier.id}
            className={picked && !skills.some((s) => s.tier === tier.id && s.projects.includes(picked)) ? "max-md:hidden" : ""}
          >
            <tr>
              <th
                scope="colgroup"
                colSpan={matrixColumns.length + 1}
                className="pb-3 pt-12 text-left font-normal"
              >
                <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-display text-2xl tracking-tight">{tier.label}</span>
                  <span className="text-sm text-mute">{tier.description}</span>
                </span>
              </th>
            </tr>
            {skills
              .filter((s) => s.tier === tier.id)
              .map((s) => (
                <tr
                  key={s.name}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setRow(s.name)}
                  onPointerLeave={() => setRow(null)}
                  className={`group border-t border-line transition-opacity duration-300 ${
                    dimRow(s) ? `opacity-25 ${picked && !s.projects.includes(picked) ? "max-md:hidden" : ""}` : ""
                  }`}
                >
                  <th scope="row" className="py-3.5 pr-4 font-normal">
                    <span className="block text-[15px] text-ivory transition-colors group-hover:text-lime">
                      {s.name}
                    </span>
                    {s.note ? <span className="block text-xs text-mute">{s.note}</span> : null}
                    {/* Compact project list for phones. */}
                    {s.projects.length ? (
                      <span className="mt-2 flex flex-wrap gap-1.5 md:hidden">
                        {matrixColumns
                          .filter((c) => s.projects.includes(c.id))
                          .map((c) => (
                            <span key={c.id} className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-ivory-2">
                              {c.label}
                            </span>
                          ))}
                      </span>
                    ) : null}
                  </th>
                  {matrixColumns.map((c) => {
                    const used = s.projects.includes(c.id);
                    return (
                      <td
                        key={c.id}
                        className={`hidden px-1 text-center transition-opacity duration-300 md:table-cell ${
                          dimCol(c.id) ? "opacity-30" : ""
                        }`}
                      >
                        {used ? (
                          <>
                            <span
                              aria-hidden
                              className={`inline-block size-2.5 rounded-full transition-transform duration-300 ${
                                tier.id === "production" ? "bg-lime" : "bg-ivory"
                              } ${col === c.id ? "scale-150" : ""}`}
                            />
                            <span className="sr-only">Used in {c.label}</span>
                          </>
                        ) : (
                          <span aria-hidden className="inline-block h-px w-2.5 bg-line-strong" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
