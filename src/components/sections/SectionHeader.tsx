import { SplitText } from "@/components/ui/SplitText";

export function SectionHeader({
  index,
  label,
  title,
  accent,
  id,
  intro,
}: {
  index: string;
  label: string;
  title: string;
  accent?: string[];
  id: string;
  intro?: React.ReactNode;
}) {
  return (
    <header className="grid gap-6 md:grid-cols-12 md:gap-8">
      <p className="eyebrow md:col-span-3 md:pt-4" data-reveal>
        <span className="text-lime">{index}</span> — {label}
      </p>
      <div className="md:col-span-9">
        <SplitText
          id={id}
          text={title}
          accent={accent}
          className="weight-shift font-display text-[clamp(2.4rem,6vw,5.75rem)] font-[400] leading-[0.98] tracking-[-0.03em]"
        />
        {/* Not revealed on scroll: this text is often the largest thing on a
            phone screen, and must not wait for scripts to appear. */}
        {intro ? (
          <div className="mt-8 max-w-[38rem] text-lg leading-relaxed text-ivory-2">
            {intro}
          </div>
        ) : null}
      </div>
    </header>
  );
}
