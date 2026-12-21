import Image from "next/image";

import selfie from "@/assets/photos/ben-mykaab.jpg";
import { contact } from "@/content/site";
import { Magnetic } from "@/components/ui/Magnetic";
import { CopyButton } from "./CopyButton";
import { InView } from "@/components/ui/InView";

const TICKS = 32;

const openTo = [
  "AI systems that are measured, not assumed: retrieval, evaluation, voice",
  "Backend APIs where the database enforces the rules",
  "Careful frontend engineering: performance, accessibility, motion",
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line pb-[calc(var(--section-y)*0.8)] pt-[var(--section-y)]">
      <div className="container-x">
        <p className="eyebrow" data-reveal>
          <span className="text-lime">05</span> — Contact
        </p>

        <div className="mt-10 grid gap-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <h2
              id="contact-title"
              data-reveal
              className="font-display text-[clamp(2.8rem,7vw,7rem)] font-[400] leading-[0.93] tracking-[-0.035em]"
            >
              Let&rsquo;s build something <span className="italic text-lime">that lasts.</span>
            </h2>
            <p data-reveal className="mt-8 max-w-[34rem] text-lg leading-relaxed text-ivory-2">
              I&rsquo;m open to engineering collaborations and professional opportunities. The
              quickest way to reach me is email; I read both inboxes.
            </p>

            <ol data-reveal className="mt-10 max-w-[36rem] border-t border-line">
              {openTo.map((t, i) => (
                <li key={t} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-3.5 text-[15px] text-ivory-2">
                  <span className="font-mono text-[11px] leading-6 text-lime">0{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>

            <ul className="mt-12 grid gap-px overflow-hidden rounded-[3px] border border-line bg-line sm:grid-cols-2">
              {contact.emails.map((e, i) => (
                <li key={e.address} data-reveal style={{ "--reveal-i": i } as React.CSSProperties} className="flex flex-col justify-between gap-6 bg-ink p-6">
                  <div className="flex items-center justify-between gap-4">
                    <p className="eyebrow">{e.label}</p>
                    <CopyButton value={e.address} />
                  </div>
                  <a href={`mailto:${e.address}`} className="link-underline w-fit break-all font-display text-[clamp(1.2rem,2vw,1.6rem)] tracking-tight hover:text-lime">
                    {e.address}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-3">
              {contact.profiles.map((p) => (
                <li key={p.handle} data-reveal>
                  <Magnetic strength={0.2}>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 rounded-full border border-line-strong px-5 py-3 text-sm transition-colors duration-300 hover:border-lime"
                    >
                      {p.label === "LinkedIn" ? <LinkedInMark /> : <GitHubMark />}
                      <span>
                        {p.handle}{" "}
                        <span className="ml-1 text-mute">{p.note}</span>
                      </span>
                      <span aria-hidden className="text-mute transition-colors group-hover:text-lime">↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </Magnetic>
                </li>
              ))}
            </ul>
          </div>

          <figure data-reveal className="relative mx-auto w-[min(78%,22rem)] md:col-span-4 md:col-start-9 md:mt-4 md:w-full">
            <div className="photo-reveal relative aspect-[4/5] rotate-[2.5deg] overflow-hidden rounded-[2px] bg-ink-3 shadow-[0_40px_100px_-30px_var(--shadow-deep)] ring-1 ring-ivory/10 transition-transform duration-700 ease-[var(--ease-out-expo)] hover:rotate-0">
              <Image
                src={selfie}
                alt="Ben Okwulu in a white MyKaab T-shirt and green-tinted glasses"
                placeholder="blur"
                sizes="(min-width: 1440px) 422px, (min-width: 768px) 30vw, 70vw"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-5 font-mono text-xs text-mute">
              Wearing the work: MyKaab, a Triax product.
            </figcaption>
          </figure>
        </div>

        {/* The closing line: the motto once, over a scale whose marks keep
            being made, one after another. */}
        <InView className="motto mt-[var(--block-y)] border-t border-line pt-12 md:pt-16">
          <figure>
            <blockquote>
              <p className="font-display text-[clamp(2rem,5.4vw,5rem)] font-[350] italic leading-[1.02] tracking-[-0.025em]">
                <span className="text-lime">Repetition</span> is the law of lasting effect.
              </p>
            </blockquote>
            <div aria-hidden className="tally mt-8 flex h-6 items-end gap-[clamp(4px,1.2vw,14px)]">
              {Array.from({ length: TICKS }, (_, i) => (
                <span key={i} style={{ "--k": i } as React.CSSProperties} className={i % 8 === 0 ? "h-6" : i % 4 === 0 ? "h-4" : "h-2.5"} />
              ))}
            </div>
            <figcaption className="eyebrow mt-5">The rule I work by: in learning, in code, in everything I ship.</figcaption>
          </figure>
        </InView>
      </div>
    </section>
  );
}

function LinkedInMark() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-current">
      <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-current">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
