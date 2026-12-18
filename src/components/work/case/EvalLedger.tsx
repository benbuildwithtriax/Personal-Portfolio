import { InView } from "@/components/ui/InView";

/**
 * The agent's evaluation record: what each harness measured, on which set,
 * and when. Figures are from the dated reports in the repository's
 * evaluation/reports folder and its backlog.
 */
type Reading = { label: string; n: number; of: number; tone?: "lime" | "ember" | "mute" };
type Row = {
  measure: string;
  result: string;
  set: string;
  date: string;
  readings: Reading[];
  note: string;
};

const rows: Row[] = [
  {
    measure: "Routing",
    result: "95/95",
    set: "95 questions: 79 knowledge, 10 personal, 6 action",
    date: "10 Nov 2026",
    readings: [{ label: "Sent to the expected route", n: 95, of: 95 }],
    note: "The first baseline, 13 Oct, scored 44/52 on an earlier 52-question set. The set grew in between, so the two are not like for like.",
  },
  {
    measure: "Retrieval",
    result: "59/70",
    set: "70 answerable knowledge questions, 603 chunks",
    date: "10 Nov 2026",
    readings: [
      { label: "Evidence within a 600-word context", n: 59, of: 70 },
      { label: "Within 300 words", n: 54, of: 70, tone: "mute" },
    ],
    note: "Adding keyword search (BM25, fused by rank) on 5 Nov moved the 600-word figure from 54/70 to 59/70.",
  },
  {
    measure: "Answers",
    result: "36/40",
    set: "40 realistic customer questions, with Pidgin and typos",
    date: "11 Nov 2026",
    readings: [
      { label: "gpt-oss-120b: good", n: 36, of: 40 },
      { label: "Partial", n: 4, of: 40, tone: "mute" },
      { label: "Wrong", n: 0, of: 40, tone: "ember" },
    ],
    note: "Hand-scored, one run, fallback off. Qwen on the same set: 33 good, 4 partial, 3 wrong.",
  },
  {
    measure: "Speech",
    result: "13.3%",
    set: "39 phrases, one speaker, air conditioning on",
    date: "2 Nov 2026",
    readings: [
      { label: "Word errors, Whisper + product-name prompt", n: 13.3, of: 100 },
      { label: "Plain Whisper", n: 21.6, of: 100, tone: "mute" },
      { label: "Parakeet", n: 28.6, of: 100, tone: "mute" },
    ],
    note: "Lower is better. One speaker only; Nigerian Pidgin still has 39% word errors.",
  },
];

export function EvalLedger() {
  return (
    <InView className="border-t border-line">
      {rows.map((r, k) => (
        <div key={r.measure} data-reveal className="grid gap-6 border-b border-line py-9 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-mute">
              E-{String(k + 1).padStart(2, "0")} · {r.date}
            </p>
            <p className="mt-3 font-display text-2xl tracking-tight">{r.measure}</p>
          </div>
          <p className="font-display text-[clamp(2.6rem,4.5vw,3.75rem)] leading-none tracking-tight md:col-span-2">
            {r.result}
          </p>
          <div className="md:col-span-7">
            <p className="text-sm text-ivory-2">{r.set}</p>
            <ul className="mt-5 space-y-3">
              {r.readings.map((x, j) => (
                <li key={x.label} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5">
                  <span className="text-[13px] text-ivory">{x.label}</span>
                  <span className="font-mono text-[11px] text-mute">
                    {x.of === 100 ? `${x.n}%` : `${x.n}/${x.of}`}
                  </span>
                  <span
                    className="meter col-span-2 block h-[3px] overflow-hidden bg-line"
                    style={{ "--v": x.n / x.of, "--d": j } as React.CSSProperties}
                  >
                    <i className={x.tone === "ember" ? "bg-ember" : x.tone === "mute" ? "bg-ivory/35" : "bg-lime"} />
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[40rem] text-[13px] leading-relaxed text-mute">{r.note}</p>
          </div>
        </div>
      ))}
    </InView>
  );
}
