/** A titled block inside a case study. */
export function Block({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="container-x mt-[var(--block-y)]" aria-label={eyebrow}>
      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        <p className="eyebrow md:col-span-3 md:pt-3">{eyebrow}</p>
        <div className="md:col-span-9">
          <h2 data-reveal className="font-display text-[clamp(2rem,4.4vw,3.75rem)] font-[400] leading-[1.02] tracking-[-0.03em]">
            {title}
          </h2>
          {intro && <p data-reveal className="mt-5 max-w-[42rem] text-lg leading-relaxed text-ivory-2">{intro}</p>}
        </div>
      </div>
      <div className="mt-12 md:mt-16">{children}</div>
    </section>
  );
}
