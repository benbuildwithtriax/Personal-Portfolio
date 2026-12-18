import Image from "next/image";

import selfie from "@/assets/photos/ben-mykaab.jpg";
import { contact, site } from "@/content/site";
import { Magnetic } from "@/components/ui/Magnetic";
import { CopyButton } from "./CopyButton";

const ECHOES = 6;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line pb-24 pt-28 md:pb-32 md:pt-40">
      <div className="container-x">
        <p className="eyebrow" data-reveal>
          <span className="text-lime">05</span> — Contact
        </p>

        {/* Repetition → lasting effect: echoes settle into one sharp line. */}
        <div data-reveal className="converge mt-14 select-none font-display text-[clamp(1.6rem,4.6vw,4.25rem)] font-[350] italic leading-[1.02] tracking-[-0.02em]" aria-hidden>
          {Array.from({ length: ECHOES }, (_, i) => (
            <p
              key={i}
              style={{ "--i": i, "--n": ECHOES - 1 - i } as React.CSSProperties}
              className="converge-line"
            >
              {site.motto}
            </p>
          ))}
        </div>
        <p className="sr-only">{site.motto}</p>

        <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <h2
              id="contact-title"
              data-reveal
              className="font-display text-[clamp(2.6rem,6.5vw,6.5rem)] font-[400] leading-[0.95] tracking-[-0.035em]"
            >
              Let&rsquo;s build something <span className="italic text-lime">that lasts.</span>
            </h2>
            <p data-reveal className="mt-8 max-w-[34rem] text-lg leading-relaxed text-ivory-2">
              I&rsquo;m open to engineering collaborations and professional opportunities,
              especially work involving AI systems, backends or careful frontend engineering.
              The quickest way to reach me is email.
            </p>

            <ul className="mt-12 divide-y divide-line border-y border-line">
              {contact.emails.map((e, i) => (
                <li key={e.address} data-reveal style={{ "--reveal-i": i } as React.CSSProperties} className="flex flex-wrap items-center justify-between gap-4 py-6">
                  <div>
                    <p className="eyebrow mb-2">{e.label}</p>
                    <a href={`mailto:${e.address}`} className="link-underline break-all font-display text-[clamp(1.3rem,2.6vw,2.1rem)] tracking-tight hover:text-lime">
                      {e.address}
                    </a>
                  </div>
                  <CopyButton value={e.address} />
                </li>
              ))}
            </ul>

            <ul className="mt-10 flex flex-wrap gap-3">
              {contact.profiles.map((p) => (
                <li key={p.handle} data-reveal>
                  <Magnetic strength={0.2}>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 rounded-full border border-line-strong px-5 py-3 text-sm transition-colors duration-300 hover:border-lime"
                    >
                      <GitHubMark />
                      <span>
                        {p.handle}
                        <span className="ml-2 text-mute">{p.note}</span>
                      </span>
                      <span aria-hidden className="text-mute transition-colors group-hover:text-lime">↗</span>
                    </a>
                  </Magnetic>
                </li>
              ))}
            </ul>
          </div>

          <figure data-reveal className="relative mx-auto w-[min(78%,22rem)] md:col-span-4 md:col-start-9 md:mt-6 md:w-full">
            <div className="photo-reveal relative aspect-[4/5] rotate-[2.5deg] overflow-hidden rounded-[2px] bg-ink-3 shadow-[0_40px_100px_-30px_var(--shadow-deep)] ring-1 ring-ivory/10 transition-transform duration-700 ease-[var(--ease-out-expo)] hover:rotate-0">
              <Image
                src={selfie}
                alt="Ben Okwulu in a white MyKaab T-shirt and green-tinted glasses"
                placeholder="blur"
                sizes="(min-width: 768px) 30vw, 70vw"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-5 font-mono text-xs text-mute">
              Wearing the work: MyKaab, a Triax product.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function GitHubMark() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-current">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
