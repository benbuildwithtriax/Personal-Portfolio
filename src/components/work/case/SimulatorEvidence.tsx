import Image from "next/image";

import type { Shot } from "@/content/projects";

/**
 * The simulator's day loop, its decision rule and its verification scripts,
 * transcribed from the repository: src/engine/simulation.ts (PHASES),
 * src/engine/mind.ts, scripts/soak.ts, scripts/behaviour.ts, scripts/e2e.mjs.
 */
const phases: { name: string; does: string; band: string }[] = [
  { name: "Grief", does: "Loss is felt first, and eases through three stages.", band: "Inner life" },
  { name: "Psychology", does: "Mood drifts toward what each person's circumstances warrant.", band: "Inner life" },
  { name: "Goals", does: "Short- and long-term ambitions are measured, completed or abandoned.", band: "Inner life" },
  { name: "Opportunities", does: "Contracts, scholarships and public posts appear and expire.", band: "Between people" },
  { name: "Relationships", does: "Affinity settles toward temperamental fit, and ties change category.", band: "Between people" },
  { name: "Decisions", does: "In shuffled order, each person scores their options and picks one, and it is resolved into consequences.", band: "Between people" },
  { name: "Promises", does: "Promises fall due. A broken one costs the defaulter everyone's trust.", band: "Between people" },
  { name: "Economy", does: "Households spend; firms pay wages, tax and dividends; the treasury pays salaries and welfare.", band: "The town" },
  { name: "Pressure", does: "Want strains a marriage; grief and strain lower form at work.", band: "The town" },
  { name: "Reputation", does: "Reputation and influence settle toward the record of one's deeds.", band: "The town" },
  { name: "Politics", does: "Approval, campaigns, alliances, elections and leadership challenges.", band: "The town" },
  { name: "Events", does: "Economic cycles, scandals, festivals, crises, windfalls, arrivals and departures.", band: "The town" },
  { name: "Generations", does: "Births, guardianship and coming of age.", band: "The town" },
  { name: "News", does: "Word of mouth carries a story at most three tellings from its source.", band: "The record" },
  { name: "Memory", does: "Memories fade unless reinforced, and the weakest make room.", band: "The record" },
  { name: "Chronicle", does: "Turning points and measured shifts are written down.", band: "The record" },
  { name: "Stories", does: "Threads are opened, advanced and closed from the day's events.", band: "The record" },
  { name: "Record", does: "A snapshot of the day's figures is kept; idle acquaintance lapses.", band: "The record" },
];

/** One simulated day: eighteen phases in the order the engine runs them. */
export function DayLoop() {
  const bands = [...new Set(phases.map((p) => p.band))];
  return (
    <div>
      <p data-reveal className="font-mono text-[11px] text-mute">
        <span className="text-lime">stepDay</span>(world) runs these in order, once for each simulated day
      </p>
      <div className="mt-8 grid gap-x-10 gap-y-12 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {bands.map((band, b) => (
          <section key={band} data-reveal style={{ "--reveal-i": b } as React.CSSProperties} aria-label={band}>
            <h3 className="eyebrow">{band}</h3>
            <ol className="mt-5 space-y-5" start={phases.findIndex((p) => p.band === band) + 1}>
              {phases.map((p, i) =>
                p.band !== band ? null : (
                  <li key={p.name} className="grid grid-cols-[1.75rem_1fr] items-baseline">
                    <span aria-hidden className={`font-mono text-[11px] ${p.name === "Decisions" ? "text-lime" : "text-mute"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-display text-xl leading-tight tracking-tight">{p.name}</p>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-ivory-2">{p.does}</p>
                    </div>
                  </li>
                ),
              )}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}

/** How a choice is made, beside one real decision opened in the live app. */
export function MindStudy({ mind, decision }: { mind: Shot; decision: Shot }) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
      <div data-reveal className="lg:col-span-5">
        <ol className="space-y-7">
          <Rule n="01" title="Every option is a sum of named terms">
            Traits, mood, goals, private drives, memories of the person involved, grief, money and the situation each add or
            subtract. Up to 27 kinds of action are weighed; only those that score above zero stay in.
          </Rule>
          <Rule n="02" title="Temperament sets how strictly the best is chosen">
            <code className="mt-1 block rounded-[2px] border border-line bg-ink-2 px-3 py-2.5 font-mono text-[11.5px] leading-relaxed text-ivory">
              weight = exp((score − best) ÷ t)
              <br />t = 0.1 + 0.3 × impulsiveness − 0.08 × conscientiousness
            </code>
            <span className="mt-2 block">
              With t kept between 0.06 and 0.4, a deliberate person almost always takes the top option and an impulsive one
              often does not.
            </span>
          </Rule>
          <Rule n="03" title="What was weighed is kept, then measured">
            The top factors, up to three alternatives and the memories that counted are stored with the choice. The change in
            wealth, mood, reputation, affinity and trust is added once the day has been resolved.
          </Rule>
        </ol>
        <p className="mt-8 border-l-2 border-lime pl-4 text-[13.5px] leading-relaxed text-ivory-2">
          On the right, day 355: Kurt Hale confronts Tay Hale in public. It was a 13% choice, and mentoring Della scored
          higher. Assertiveness and an old grievance drew him to it; agreeableness and the memory of a public humiliation
          held him back.
        </p>
      </div>
      <div className="grid grid-cols-2 items-start gap-3 sm:gap-6 lg:col-span-7">
        {[decision, mind].map((s, i) => (
          <figure key={s.caption} data-reveal style={{ "--reveal-i": i } as React.CSSProperties} className={i ? "sm:mt-12" : ""}>
            <div className="overflow-hidden rounded-[3px] border border-line-strong bg-ink-3 shadow-[0_30px_80px_-30px_var(--shadow-deep)]">
              <Image src={s.src} alt={s.alt} placeholder="blur" sizes="(min-width: 1024px) 26vw, 46vw" className="h-auto w-full" />
            </div>
            <figcaption className="mt-3 font-mono text-[10.5px] leading-relaxed text-mute">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function Rule({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[2.25rem_1fr] items-baseline">
      <span aria-hidden className="font-mono text-[11px] text-lime">
        {n}
      </span>
      <div>
        <p className="font-display text-xl leading-tight tracking-tight">{title}</p>
        <div className="mt-2 text-[14px] leading-relaxed text-ivory-2">{children}</div>
      </div>
    </li>
  );
}

const checks: { n: string; unit: string; name: string; how: string; items: string[] }[] = [
  {
    n: "400 × 3",
    unit: "days × seeds",
    name: "Soak",
    how: "The engine alone, with these asserted after every simulated day.",
    items: [
      "Money in the town equals the recorded supply, to within half a crown",
      "Moods, drives and memory strength stay inside their ranges",
      "Partners and kin are symmetric; no one is partnered with kin",
      "A recorded cause never has a later id than its effect",
      "The same seed gives an identical world; a save and reload gives an identical future",
    ],
  },
  {
    n: "80",
    unit: "checks",
    name: "Behaviour",
    how: "Statistics over eight seeded societies, and paired worlds that differ by one intervention.",
    items: [
      "The most extraverted third seek company at least 1.5 times as often as the least",
      "Trust does not simply grow back 46 days after a betrayal",
      "Word does not reach third parties at once, but does within a week",
      "A hostile marriage ending produces relief, not grief",
      "With no intervention, the alternate history is the real one",
    ],
  },
  {
    n: "61",
    unit: "checks",
    name: "Browser",
    how: "puppeteer-core driving Chrome against the production build, at 1500, 820 and 390 pixels wide.",
    items: [
      "A decision can be opened to show how it was reached, with the alternatives and the outcome",
      "A surviving spouse reacts according to the bond they had",
      "Running the same experiment again reproduces it exactly, and the watched town is untouched",
      "A save from an earlier version opens on the same day, is upgraded, and runs on",
      "No page scrolls sideways, and no errors are logged",
    ],
  },
];

/** How the engine is checked, counted in the repository's scripts. */
export function SimChecks() {
  return (
    <div>
      <div className="grid border-t border-line lg:grid-cols-3">
        {checks.map((c, k) => (
          <section
            key={c.name}
            data-reveal
            style={{ "--reveal-i": k } as React.CSSProperties}
            aria-label={c.name}
            className="border-b border-line py-8 lg:border-b-0 lg:px-8 lg:first:pl-0 lg:last:pr-0 lg:not-first:border-l"
          >
            <p className="eyebrow">{c.name}</p>
            <p className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-[clamp(2.4rem,4vw,3.25rem)] leading-none tracking-tight">{c.n}</span>
              <span className="font-mono text-[11px] text-mute">{c.unit}</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ivory">{c.how}</p>
            <ul className="mt-5 space-y-2.5">
              {c.items.map((x) => (
                <li key={x} className="flex gap-3 text-[13.5px] leading-relaxed text-ivory-2">
                  <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-lime" />
                  {x}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-8 max-w-[46rem] text-[13px] leading-relaxed text-mute">
        Counted in the repository&rsquo;s <code className="font-mono text-[12px]">scripts/</code> on 30 December 2026. Its notes
        record an earlier 72 behaviour checks and 55 browser checks passing; the suites have grown since, and the newer
        totals are counts of checks, not a recorded run.
      </p>
    </div>
  );
}
