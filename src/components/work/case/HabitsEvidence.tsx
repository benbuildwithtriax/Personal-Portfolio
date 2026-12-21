import { InView } from "@/components/ui/InView";

/** The habit tracker's 72 test functions, by package, counted in the repository. */
const tests = [
  { pkg: "internal/server", n: 29, kind: "integration", note: "HTTP end to end against real PostgreSQL" },
  { pkg: "internal/habit", n: 13, kind: "unit", note: "streaks and progress as pure functions" },
  { pkg: "internal/config", n: 6, kind: "unit" },
  { pkg: "internal/httpx", n: 6, kind: "unit", note: "JSON decoding, body limits, middleware" },
  { pkg: "internal/ratelimit", n: 6, kind: "unit" },
  { pkg: "internal/auth", n: 4, kind: "unit", note: "password rules and hashing" },
  { pkg: "internal/server", n: 4, kind: "unit", note: "OpenAPI spec vs the route table; origin config" },
  { pkg: "migrations", n: 4, kind: "integration", note: "up, down and up again on real PostgreSQL" },
];

const groups = [
  { name: "Health", routes: ["GET /health"] },
  { name: "Auth", routes: ["POST /api/register", "POST /api/login", "POST /api/logout"] },
  { name: "Account", routes: ["GET /api/me", "PATCH /api/me", "POST /api/me/password", "DELETE /api/me"] },
  { name: "Habits", routes: ["GET /api/habits", "POST /api/habits", "GET /api/habits/{id}", "PUT /api/habits/{id}", "DELETE /api/habits/{id}"] },
  { name: "Categories", routes: ["GET /api/categories", "POST /api/categories", "PUT /api/categories/{id}", "DELETE /api/categories/{id}"] },
  {
    name: "Tracking",
    routes: [
      "PUT /api/habits/{id}/completions/{date}",
      "DELETE /api/habits/{id}/completions/{date}",
      "GET /api/habits/{id}/completions",
      "GET /api/habits/{id}/stats",
      "GET /api/today",
      "GET /api/stats/summary",
    ],
  },
];

/** `compact` (home page) drops the footnote and tightens the rows. */
export function TestBreakdown({ compact = false }: { compact?: boolean }) {
  const max = Math.max(...tests.map((t) => t.n));
  return (
    <InView>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <p className={`font-display leading-none tracking-tight ${compact ? "text-4xl" : "text-[clamp(3rem,6vw,5rem)]"}`}>72</p>
        <p className="font-mono text-[11px] text-mute">
          test functions · <span className="text-lime">■</span> unit 39 · <span className="text-ivory">■</span> integration, real PostgreSQL 33
        </p>
      </div>
      <ul className={compact ? "mt-6 space-y-3" : "mt-8 space-y-4"}>
        {tests.map((t, i) => (
          <li key={t.pkg + t.kind} className="grid grid-cols-[minmax(8.5rem,11rem)_1fr_2rem] items-center gap-x-4 gap-y-1">
            <span className="truncate font-mono text-[11.5px] text-ivory-2">{t.pkg}</span>
            <span className="meter block h-2" style={{ "--v": t.n / max, "--d": i } as React.CSSProperties}>
              <i className={t.kind === "unit" ? "bg-lime" : "bg-ivory/80"} />
            </span>
            <span className="text-right font-mono text-xs text-ivory">{t.n}</span>
            {t.note && <span className="col-start-2 col-end-4 text-[12px] leading-snug text-mute">{t.note}</span>}
          </li>
        ))}
      </ul>
      {!compact && (
        <p className="mt-8 text-[13px] leading-relaxed text-mute">
          Counted from the repository&rsquo;s <code className="font-mono text-[12px]">*_test.go</code> files
          (TestMain excluded; subtests not counted). Integration tests refuse any database whose name
          doesn&rsquo;t end in <code className="font-mono text-[12px]">_test</code>.
        </p>
      )}
    </InView>
  );
}

export function EndpointMap({ compact = false }: { compact?: boolean }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <p className={`font-display leading-none tracking-tight ${compact ? "text-4xl" : "text-[clamp(3rem,6vw,5rem)]"}`}>23</p>
        <p className="font-mono text-[11px] text-mute">endpoints · OpenAPI 3.1, checked against the route table by a test</p>
      </div>
      <dl className={compact ? "mt-5 gap-x-8 space-y-4 sm:columns-2" : "mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2"}>
        {groups.map((g) => (
          <div key={g.name} className="break-inside-avoid border-t border-line pt-3">
            <dt className="eyebrow">{g.name}</dt>
            <dd>
              <ul className="mt-2 space-y-1">
                {g.routes.map((r) => {
                  const [m, ...p] = r.split(" ");
                  return (
                    <li key={r} className="flex gap-2 font-mono text-[11.5px] leading-snug">
                      <span className={`w-12 shrink-0 ${m === "GET" ? "text-mute" : m === "DELETE" ? "text-ember" : "text-lime"}`}>{m}</span>
                      <span className="min-w-0 break-all text-ivory-2">{p.join(" ")}</span>
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
