import { InView } from "@/components/ui/InView";

/**
 * A sequence diagram drawn with HTML: lanes as columns, each message a row
 * with an arrow between lanes. Read in order, each row is also a sentence
 * for assistive technology.
 */
export type Message = {
  from: number;
  to: number;
  label: string;
  detail?: string;
  /** Marked as not exercised (e.g. not connected in a local demo). */
  off?: boolean;
};

export function Sequence({ lanes, messages, offNote }: { lanes: string[]; messages: Message[]; offNote?: string }) {
  const x = (i: number) => ((i + 0.5) / lanes.length) * 100;
  return (
    <InView className="sequence relative">
      {/* Lane heads */}
      <div aria-hidden className="grid" style={{ gridTemplateColumns: `repeat(${lanes.length}, 1fr)` }}>
        {lanes.map((l) => (
          <div key={l} className="text-center">
            <span className="inline-block rounded-full border border-line-strong bg-ink-2 px-3 py-1.5 font-mono text-[10.5px] text-ivory md:px-4 md:text-[11px]">
              {l}
            </span>
          </div>
        ))}
      </div>

      <ol className="relative mt-3">
        {/* Lifelines */}
        {lanes.map((l, i) => (
          <span key={l} aria-hidden className="absolute top-0 bottom-0 w-px border-l border-dashed border-line-strong" style={{ left: `${x(i)}%` }} />
        ))}
        {messages.map((m, k) => {
          const self = m.from === m.to;
          const left = Math.min(x(m.from), x(m.to));
          const width = Math.abs(x(m.to) - x(m.from));
          const rightward = m.to > m.from;
          const tone = m.off ? "border-ember/70" : "border-lime";
          return (
            <li key={k} className="seq-row relative py-3.5" style={{ "--k": k } as React.CSSProperties}>
              <span className="sr-only">
                {k + 1}. {lanes[m.from]} {self ? "" : `to ${lanes[m.to]}`}:{" "}
              </span>
              {self ? (
                <div className="relative" style={{ marginLeft: `${x(m.from)}%` }}>
                  <span aria-hidden className={`seq-line absolute top-1 left-0 h-5 w-7 rounded-r-md border border-l-0 ${tone} ${m.off ? "border-dashed" : ""}`} />
                  <div className="ml-10 max-w-[min(26rem,55vw)]">
                    <Label m={m} k={k} />
                  </div>
                </div>
              ) : (
                <div className="relative" style={{ marginLeft: `${left}%`, width: `${width}%` }}>
                  <div className={`px-2 ${rightward ? "text-left" : "text-right"}`}>
                    <Label m={m} k={k} />
                  </div>
                  <span aria-hidden className={`seq-line mt-2 block border-t ${tone} ${m.off ? "border-dashed" : ""} ${rightward ? "origin-left" : "origin-right"}`} />
                  <span
                    aria-hidden
                    className={`absolute bottom-[-4px] size-2 rotate-45 border-t border-r ${tone} ${rightward ? "right-[1px]" : "left-[1px] rotate-[225deg]"}`}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {offNote && (
        <p className="mt-6 flex items-center gap-3 font-mono text-[11px] text-mute">
          <span aria-hidden className="block w-8 border-t border-dashed border-ember/70" /> {offNote}
        </p>
      )}
    </InView>
  );
}

function Label({ m, k }: { m: Message; k: number }) {
  return (
    <>
      <p className="font-mono text-[11px] leading-snug text-ivory md:text-[12px]">
        <span aria-hidden className="mr-2 text-mute">{String(k + 1).padStart(2, "0")}</span>
        {m.label}
      </p>
      {m.detail && <p className="mt-0.5 text-[12px] leading-snug text-ivory-2 max-md:hidden">{m.detail}</p>}
    </>
  );
}
