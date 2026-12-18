import Link from "next/link";

import { journey } from "@/content/journey";
import { SectionHeader } from "./SectionHeader";

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="relative border-t border-line py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          index="04"
          label="Journey"
          id="journey-title"
          title="git log --since=2018"
          accent={["--since=2018"]}
          intro={
            <p>
              Every date here is from my CV or from git history, and the hashes are real first
              commits. It&rsquo;s a short log so far, and that&rsquo;s the point: it moves quickly,
              and every entry shipped something.
            </p>
          }
        />

        <ol className="relative mt-20 md:ml-[25%]">
          {/* The main line; it grows as the section scrolls past. */}
          <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line md:left-[11.5rem]" />
          <span aria-hidden className="rail-grow absolute bottom-2 left-[5px] top-2 w-px bg-lime md:left-[11.5rem]" />

          {journey.map((m, i) => {
            const isProject = m.kind === "project";
            const content = (
              <>
                <span className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-2xl tracking-tight md:text-[1.75rem]">{m.title}</span>
                  {m.commit ? (
                    <code className="rounded-sm border border-line px-1.5 py-0.5 font-mono text-[11px] text-lime">
                      {m.commit}
                    </code>
                  ) : null}
                </span>
                <span className="mt-2 block max-w-[34rem] leading-relaxed text-ivory-2">{m.body}</span>
              </>
            );
            return (
              <li
                key={`${m.date}-${m.title}`}
                data-reveal
                style={{ "--reveal-i": i % 3 } as React.CSSProperties}
                className="relative grid gap-2 pb-12 pl-8 last:pb-0 md:grid-cols-[11.5rem_1fr] md:gap-0 md:pl-0"
              >
                <span className="font-mono text-xs leading-8 text-mute md:pr-8 md:text-right">{m.date}</span>
                <span
                  aria-hidden
                  className={`absolute left-0 top-2 size-[11px] rounded-full border-2 md:left-[calc(11.5rem-5px)] ${
                    m.kind === "work"
                      ? "border-lime bg-lime"
                      : isProject
                        ? "border-lime bg-ink"
                        : "border-ivory/60 bg-ink"
                  }`}
                />
                {isProject && (
                  <svg aria-hidden viewBox="0 0 40 28" className="absolute left-[11px] top-[7px] hidden h-7 w-10 md:left-[calc(11.5rem+6px)] md:block">
                    <path d="M0 1 C 18 1, 22 14, 40 14" fill="none" stroke="rgba(200,242,90,0.45)" strokeWidth="1" />
                  </svg>
                )}
                <div className="md:pl-14">
                  {m.slug ? (
                    <Link href={`/work/${m.slug}`} className="group block" data-cursor="View case">
                      {content}
                      <span className="mt-3 inline-block font-mono text-xs text-mute transition-colors group-hover:text-lime">
                        Case study →
                      </span>
                    </Link>
                  ) : m.href ? (
                    <a href={m.href} target="_blank" rel="noopener noreferrer" className="group block">
                      {content}
                      <span className="mt-3 inline-block font-mono text-xs text-mute transition-colors group-hover:text-lime">
                        View on GitHub ↗
                      </span>
                    </a>
                  ) : (
                    <div>{content}</div>
                  )}
                </div>
              </li>
            );
          })}
          <li data-reveal className="relative grid pl-8 pt-12 md:grid-cols-[11.5rem_1fr] md:pl-0">
            <span className="font-mono text-xs leading-8 text-lime md:pr-8 md:text-right">HEAD</span>
            <span aria-hidden className="absolute left-0 top-14 size-[11px] animate-[pulse-dot_2s_ease-in-out_infinite] rounded-full bg-lime md:left-[calc(11.5rem-5px)]" />
            <p className="font-display text-2xl italic text-ivory-2 md:pl-14">Still building. Next commit pending.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
