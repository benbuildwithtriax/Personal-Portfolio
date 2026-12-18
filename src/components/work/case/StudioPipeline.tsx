import { InView } from "@/components/ui/InView";

/**
 * The studio's nine stages, with the approval gate between each. Who did
 * what is kept apart: Ben's direction and approvals, and the documents and
 * code produced with Claude Code.
 */
type Stage = { name: string; made: string; kind: "direction" | "claude" | "prepared" | "engine" | "held" };

const stages: Stage[] = [
  { name: "Brief", made: "Ben's direction: what the ad must do", kind: "direction" },
  { name: "Concept", made: "Creative direction skill", kind: "claude" },
  { name: "Script", made: "Scriptwriting skill; every claim checked against the approved claims file", kind: "claude" },
  { name: "Storyboard", made: "Storyboarding skill", kind: "claude" },
  { name: "Prompts", made: "AI video preparation: costed and validated, then not needed", kind: "prepared" },
  { name: "Footage", made: "Rendered by the Python animation engine, frame by frame", kind: "engine" },
  { name: "Motion graphics", made: "Motion graphics skill", kind: "claude" },
  { name: "Final", made: "Post-production skill: captions, audio, three aspect ratios", kind: "claude" },
  { name: "Distribution", made: "Social advertising skill; publication waits on legal checks", kind: "held" },
];

const dot: Record<Stage["kind"], string> = {
  direction: "bg-lime border-lime",
  claude: "bg-ink border-ivory/70",
  engine: "bg-ivory border-ivory",
  prepared: "bg-ink border-dashed border-mute",
  held: "bg-ink border-ember",
};

export function StudioPipeline() {
  return (
    <InView>
      <ol className="pipeline relative grid gap-0 lg:grid-cols-9">
        <span aria-hidden className="pipeline-rail absolute top-[9px] right-[5.5%] left-[5.5%] hidden h-px bg-line-strong lg:block" />
        <span aria-hidden className="pipeline-rail-fill absolute top-[9px] right-[5.5%] left-[5.5%] hidden h-px origin-left bg-lime lg:block" />
        {stages.map((s, i) => (
          <li
            key={s.name}
            className="relative grid grid-cols-[1.5rem_1fr] gap-x-4 pb-8 lg:block lg:pb-0 lg:text-center"
            style={{ "--k": i } as React.CSSProperties}
          >
            {/* Vertical rail on small screens. */}
            {i < stages.length - 1 && <span aria-hidden className="absolute top-5 bottom-0 left-[11px] w-px bg-line-strong lg:hidden" />}
            <span className={`pipeline-node relative z-10 mt-0.5 block size-[19px] rounded-full border-2 lg:mx-auto ${dot[s.kind]}`} />
            {i > 0 && (
              <span
                aria-hidden
                className="absolute -top-[2px] left-[-6px] z-10 hidden size-[11px] -translate-x-1/2 rotate-45 border border-lime bg-ink-2 lg:top-[4px] lg:left-0 lg:block"
              />
            )}
            <div className="lg:mt-5 lg:px-1.5">
              <p className="font-mono text-[10px] text-mute">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 font-display text-lg leading-tight tracking-tight">{s.name}</p>
              <p className="mt-2 text-[12.5px] leading-snug text-ivory-2">{s.made}</p>
            </div>
          </li>
        ))}
      </ol>

      <ul className="mt-12 grid gap-x-8 gap-y-4 border-t border-line pt-6 text-[13px] sm:grid-cols-2 lg:grid-cols-3">
        <Legend mark={<span className="block size-3 rounded-full border-2 border-lime bg-lime" />} term="Ben" text="Direction: designed the workflow, its rules and gates" />
        <Legend mark={<span className="block size-2.5 rotate-45 border border-lime" />} term="Gate" text="Ben's recorded approval before the next stage starts" />
        <Legend mark={<span className="block size-3 rounded-full border-2 border-ivory/70" />} term="Claude Code" text="Produced the stage's documents, under that direction" />
        <Legend mark={<span className="block size-3 rounded-full border-2 border-ivory bg-ivory" />} term="Engine" text="~25,000 lines of Python, written with Claude Code" />
        <Legend mark={<span className="block size-3 rounded-full border-2 border-dashed border-mute" />} term="Prepared" text="Ready, deliberately not used" />
        <Legend mark={<span className="block size-3 rounded-full border-2 border-ember" />} term="On hold" text="Awaiting legal clearance" />
      </ul>
    </InView>
  );
}

function Legend({ mark, term, text }: { mark: React.ReactNode; term: string; text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span aria-hidden className="mt-1 grid w-4 shrink-0 place-items-center">
        {mark}
      </span>
      <div>
        <span className="text-ivory">{term}: </span>
        <span className="text-ivory-2">{text}</span>
      </div>
    </li>
  );
}
