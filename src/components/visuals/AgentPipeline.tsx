/**
 * The agent's real request path, drawn as HTML so it stays readable at every
 * size. Stages and branches mirror the code: router.py → knowledge.py →
 * agent.py (LLM + fallback) → post-processing → speech.
 */
const stages = [
  {
    k: "Input",
    title: "Text, push-to-talk or a live call",
    sub: "Speech becomes text with Whisper, prompted with product names",
  },
  {
    k: "Router",
    title: "Deterministic rules first",
    sub: "Personal, action, handover and identity requests get a fixed reply and never reach the model",
    branch: "fixed reply",
  },
  {
    k: "Retrieval",
    title: "BM25 ⊕ MiniLM, fused by RRF",
    sub: "Passages added until a 600-word budget is full",
  },
  {
    k: "Model",
    title: "gpt-oss-120b on Groq",
    sub: "Falls back once to gpt-oss-20b on 429, 5xx, timeout or connection loss",
    branch: "fallback",
  },
  {
    k: "Output",
    title: "Checked, then spoken",
    sub: "Unbacked promises removed; reply voiced in Azure's Nigerian English",
  },
];

export function AgentPipeline({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative rounded-[2px] border border-line bg-ink-2 p-6 md:p-8">
      <div className="mb-6 flex items-center justify-between font-mono text-[11px] text-mute">
        <span>request path</span>
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-lime motion-safe:animate-[pulse-dot_2s_ease-in-out_infinite]" />
          live diagram
        </span>
      </div>

      <ol className="relative grid gap-0 lg:grid-cols-5 lg:gap-3">
        {/* Connector: vertical on small screens, horizontal on large. */}
        <span aria-hidden className="absolute bottom-6 left-[7px] top-6 w-px bg-line-strong lg:bottom-auto lg:left-6 lg:right-6 lg:top-[7px] lg:h-px lg:w-auto" />
        <span aria-hidden className="pipe-dot absolute left-[4px] top-6 size-[7px] rounded-full bg-lime shadow-[0_0_12px_color-mix(in_oklab,var(--color-lime)_80%,transparent)] lg:left-6 lg:top-[4px]" />

        {stages.map((s, i) => (
          <li key={s.k} className="relative pb-6 pl-8 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-8">
            <span
              aria-hidden
              className={`absolute left-0 top-0 size-[15px] rounded-full border bg-ink-2 lg:top-0 ${
                i === 2 || i === 3 ? "border-lime" : "border-ivory/50"
              }`}
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
              {String(i + 1).padStart(2, "0")} · {s.k}
            </p>
            <p className="mt-2 text-[15px] leading-snug text-ivory">{s.title}</p>
            {!compact && <p className="mt-2 text-sm leading-relaxed text-mute">{s.sub}</p>}
            {s.branch && (
              <p
                className={`mt-3 inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[10px] ${
                  s.branch === "fallback" ? "border-ember/50 text-ember" : "border-line-strong text-ivory-2"
                }`}
              >
                <span aria-hidden>↳</span>
                {s.branch}
              </p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
