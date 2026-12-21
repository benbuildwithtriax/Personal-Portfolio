import { useId } from "react";

/**
 * The habit tracker's PostgreSQL schema after migrations 0001–0008,
 * transcribed from the migration files. SVG on wide screens, a list on
 * phones (where an SVG's text would be too small to read).
 */
type Col = { name: string; type: string; tag?: "PK" | "FK" | "UQ" | "CK" | "PK·FK" };
type Table = { name: string; x: number; y: number; cols: Col[]; accent?: boolean };

const W = 236;
const HEAD = 34;
const ROW = 22;

const tables: Table[] = [
  {
    name: "sessions",
    x: 24,
    y: 48,
    cols: [
      { name: "token_hash", type: "text · sha-256", tag: "PK" },
      { name: "user_id", type: "int", tag: "FK" },
      { name: "created_at", type: "timestamptz" },
      { name: "expires_at", type: "timestamptz" },
    ],
  },
  {
    name: "users",
    x: 362,
    y: 16,
    cols: [
      { name: "id", type: "serial", tag: "PK" },
      { name: "name", type: "text" },
      { name: "email", type: "text · lowercase", tag: "UQ" },
      { name: "password_hash", type: "text · bcrypt" },
      { name: "timezone", type: "text · IANA" },
      { name: "created_at", type: "timestamptz" },
    ],
  },
  {
    name: "categories",
    x: 700,
    y: 48,
    cols: [
      { name: "id", type: "serial", tag: "PK" },
      { name: "user_id", type: "int", tag: "FK" },
      { name: "name", type: "text · unique per user", tag: "UQ" },
      { name: "created_at", type: "timestamptz" },
    ],
  },
  {
    name: "habits",
    x: 362,
    y: 262,
    accent: true,
    cols: [
      { name: "id", type: "serial", tag: "PK" },
      { name: "user_id", type: "int", tag: "FK" },
      { name: "category_id", type: "int · nullable", tag: "FK" },
      { name: "name", type: "text" },
      { name: "description", type: "text" },
      { name: "frequency", type: "daily | weekly", tag: "CK" },
      { name: "is_active", type: "bool" },
      { name: "created_at", type: "timestamptz" },
    ],
  },
  {
    name: "habit_completions",
    x: 700,
    y: 330,
    cols: [
      { name: "habit_id", type: "int", tag: "PK·FK" },
      { name: "completed_on", type: "date", tag: "PK" },
      { name: "created_at", type: "timestamptz" },
    ],
  },
];

const byName = Object.fromEntries(tables.map((t) => [t.name, t]));
const rowY = (t: Table, i: number) => t.y + HEAD + ROW * i + ROW / 2 + 4;
const height = (t: Table) => HEAD + ROW * t.cols.length + 10;

const relations = [
  { from: "sessions", fi: 1, to: "users", ti: 0, side: "lr", label: "cascade" },
  { from: "categories", fi: 1, to: "users", ti: 0, side: "rl", label: "cascade" },
  { from: "habits", fi: 1, to: "users", ti: 0, side: "up", label: "cascade" },
  { from: "habits", fi: 2, to: "categories", ti: 0, side: "rr", label: "(category_id, user_id) · set null", accent: true },
  { from: "habit_completions", fi: 0, to: "habits", ti: 0, side: "rl2", label: "cascade" },
] as const;

function path(r: (typeof relations)[number]) {
  const a = byName[r.from];
  const b = byName[r.to];
  const ay = rowY(a, r.fi) - 4;
  const by = rowY(b, r.ti) - 4;
  switch (r.side) {
    case "lr": {
      const x1 = a.x + W, x2 = b.x;
      const mx = (x1 + x2) / 2;
      return `M${x1},${ay} C${mx},${ay} ${mx},${by} ${x2},${by}`;
    }
    case "rl": {
      const x1 = a.x, x2 = b.x + W;
      const mx = (x1 + x2) / 2;
      return `M${x1},${ay} C${mx},${ay} ${mx},${by} ${x2},${by}`;
    }
    case "up": {
      const x1 = a.x, x2 = b.x;
      return `M${x1},${ay} C${x1 - 56},${ay} ${x2 - 56},${by} ${x2},${by}`;
    }
    case "rr": {
      const x1 = a.x + W, x2 = b.x;
      return `M${x1},${ay} C${x1 + 50},${ay} ${x2 - 60},${by} ${x2},${by}`;
    }
    case "rl2": {
      const x1 = a.x, x2 = b.x + W;
      const mx = (x1 + x2) / 2;
      return `M${x1},${ay} C${mx},${ay} ${mx},${by} ${x2},${by}`;
    }
  }
}

/** `compact` (home page): on phones, lists only the key and checked columns. */
export function SchemaDiagram({ compact = false }: { compact?: boolean }) {
  const title = useId();
  return (
    <figure className="rounded-[2px] border border-line bg-ink-2 p-5 md:p-8">
      <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-mute">
        <span>postgresql · after migrations 0001–0008</span>
        <span className="hidden sm:inline">every user_id is ON DELETE CASCADE</span>
      </div>

      <svg viewBox="0 0 960 520" role="img" aria-labelledby={title} className="hidden w-full md:block">
        <title id={title}>
          Entity relationship diagram: users own sessions, categories and habits; habits own
          completions; a habit&rsquo;s category must belong to the same user.
        </title>
        {relations.map((r, i) => {
          const d = path(r);
          const accent = "accent" in r && r.accent;
          return (
            <g key={i}>
              <path d={d} fill="none" strokeWidth={1.25} className={accent ? "stroke-lime" : "stroke-ivory/30"} />
              <path d={d} fill="none" strokeWidth={1.25} className={`flow-dash ${accent ? "stroke-lime" : "stroke-ivory/55"}`} opacity={0.6} />
            </g>
          );
        })}
        <text x={612} y={238} className="fill-lime" fontSize={11} fontFamily="var(--font-mono)">
          composite FK
        </text>
        <text x={612} y={252} className="fill-mute" fontSize={10} fontFamily="var(--font-mono)">
          (category_id, user_id)
        </text>

        {tables.map((t) => (
          <g key={t.name}>
            <rect x={t.x} y={t.y} width={W} height={height(t)} rx={3} className={`fill-ink-2 ${t.accent ? "stroke-lime" : "stroke-ivory/25"}`} />
            <rect x={t.x} y={t.y} width={W} height={HEAD - 6} rx={3} className={t.accent ? "fill-lime/10" : "fill-ivory/5"} />
            <text x={t.x + 14} y={t.y + 19} className="fill-ivory" fontSize={13} fontFamily="var(--font-mono)" fontWeight={500}>
              {t.name}
            </text>
            {t.cols.map((c, i) => (
              <g key={c.name}>
                <text x={t.x + 14} y={rowY(t, i)} className="fill-ivory" fontSize={11.5} fontFamily="var(--font-mono)">
                  {c.name}
                </text>
                <text x={t.x + W - 14} y={rowY(t, i)} className="fill-mute" fontSize={10} fontFamily="var(--font-mono)" textAnchor="end">
                  {c.tag ? `${c.type} · ${c.tag}` : c.type}
                </text>
              </g>
            ))}
          </g>
        ))}
      </svg>

      <ul className="grid gap-3 md:hidden">
        {tables.map((t) => (
          <li key={t.name} className={`rounded-[2px] border p-4 ${t.accent ? "border-lime/60" : "border-line"}`}>
            <p className="font-mono text-sm text-ivory">{t.name}</p>
            <ul className="mt-2 space-y-1">
              {t.cols.filter((c) => !compact || c.tag).map((c) => (
                <li key={c.name} className="flex justify-between gap-3 font-mono text-[11px]">
                  <span className="text-ivory-2">{c.name}</span>
                  <span className="text-right text-mute">{c.tag ? `${c.type} · ${c.tag}` : c.type}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
        <li className="font-mono text-[11px] leading-relaxed text-mute">
          users → sessions, categories, habits (cascade) · habits → habit_completions (cascade) ·
          habits.(category_id, user_id) → categories.(id, user_id), set null
        </li>
      </ul>
    </figure>
  );
}
