import { InView } from "@/components/ui/InView";

/**
 * Before → after readings from the Triax website's own reports. Each bar is
 * drawn to the scale of its own "before" value.
 */
const readings = [
  { label: "Hero imagery", before: 16.6, after: 2.7, unit: "MB", fmt: (v: number) => `${v} MB` },
  { label: "First visit to Home", before: 1066, after: 517, unit: "KB", fmt: (v: number) => `${v.toLocaleString("en-GB")} KB` },
  { label: "Database queries per Home render", before: 9, after: 6, unit: "", fmt: (v: number) => `${v}` },
  { label: "Lint errors in the inherited code", before: 37, after: 0, unit: "", fmt: (v: number) => `${v}` },
];

const a11y = [
  "Playwright and axe-core scan every page in the sitemap",
  "Both themes, at desktop and phone sizes",
  "Against WCAG 2.2 A and AA: 527 checks passing, 0 failed",
  "Two independent test rounds",
  "A site-wide control pauses all motion; reduced motion is respected",
];
const seo = [
  "A dynamic sitemap with real modification dates",
  "Per-page metadata, with SEO fields the admin can edit",
  "Clean-URL redirects",
  "JSON-LD for the organisation and its offices, articles, products and job postings",
  "Structured data escaped against injection",
];

export function Readings({ className }: { className?: string }) {
  return (
    <ul className={className}>
      {readings.map((r, i) => (
        <li key={r.label}>
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-[15px] text-ivory">{r.label}</span>
            <span className="font-mono text-xs text-mute">
              {r.fmt(r.before)} → <span className="text-lime">{r.fmt(r.after)}</span>
            </span>
          </div>
          <span className="meter mt-3 block h-1.5 bg-ivory/12" style={{ "--v": 1, "--d": i } as React.CSSProperties}>
            <i className="bg-ivory/25" />
          </span>
          <span
            className="meter -mt-1.5 block h-1.5"
            style={{ "--v": r.after / r.before, "--d": i + 2 } as React.CSSProperties}
          >
            <i className="bg-lime" />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function WebsiteEvidence() {
  return (
    <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
      <InView className="lg:col-span-7">
        <p className="eyebrow">Measured before → after</p>
        <Readings className="mt-8 space-y-8" />
        <p className="mt-8 max-w-[36rem] text-[13px] leading-relaxed text-mute">
          From the project&rsquo;s performance and upgrade reports. Page-speed figures are lab
          measurements on one machine, not real-visitor data; the best home-page run is listed in
          the evidence below with the re-measure that followed it.
        </p>
      </InView>

      <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
        <Panel title="Accessibility" tag="draft report, not a certification" items={a11y} />
        <Panel title="Search" tag="structured on every page type" items={seo} />
      </div>
    </div>
  );
}

function Panel({ title, tag, items }: { title: string; tag: string; items: string[] }) {
  return (
    <div data-reveal className="rounded-[3px] border border-line bg-ink-2 p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl tracking-tight">{title}</h3>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{tag}</span>
      </div>
      <ul className="mt-5 space-y-2.5">
        {items.map((t) => (
          <li key={t} className="flex gap-3 text-[13.5px] leading-snug text-ivory-2">
            <span aria-hidden className="mt-[0.55em] size-1 shrink-0 rounded-full bg-lime" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
