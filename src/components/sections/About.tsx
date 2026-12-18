import Image from "next/image";

import portrait from "@/assets/photos/ben-portrait.jpg";
import { SectionHeader } from "./SectionHeader";
import { site } from "@/content/site";

const chapters = [
  {
    when: "2018 – 2023",
    title: "The lab",
    body: "I studied Industrial Chemistry at the University of Jos. The lab taught me a way of working before it taught me any reactions: change one variable, record what happens, and repeat until the result holds.",
  },
  {
    when: "2025 – 2026",
    title: "The switch",
    body: "Harvard's CS50 turned curiosity into practice: pointers, memory and data structures by hand in C, then Python and SQL. It's where I learned that understanding how a system works beats memorising what it does.",
  },
  {
    when: "Since July 2026",
    title: "The work",
    body: "I joined Triax Technologies as an IT Assistant on 1 July 2026, and I've been building software there ever since: an online store, the company website's revamp, a customer-care agent, and production work for MyKaab, Triax's ride-hailing service.",
  },
  {
    when: "Now",
    title: "The pull",
    body: "What absorbs me most is where software meets language: retrieval, evaluation, voice. I'd rather prove an AI system works with a test set than describe it with adjectives.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          index="01"
          label="About"
          id="about-title"
          title="A chemist’s method, applied to software."
          accent={["software."]}
        />

        <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-12 md:gap-8">
          <figure data-reveal className="group relative md:col-span-5 md:col-start-1 md:row-span-2 md:mt-24">
            <div className="photo-reveal relative aspect-[4/5] overflow-hidden rounded-[2px] bg-ink-3">
              <Image
                src={portrait}
                alt="Ben Okwulu, smiling, in a lavender kaftan and black-framed glasses"
                placeholder="blur"
                sizes="(min-width: 768px) 38vw, 90vw"
                className="h-full w-full object-cover"
              />
              <div aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ivory/10" />
            </div>
            <figcaption className="mt-4 flex items-center justify-between font-mono text-xs text-mute">
              <span>Ben Okwulu</span>
              <span>{site.location}</span>
            </figcaption>
            <div
              aria-hidden
              className="absolute -right-4 -top-4 hidden h-24 w-24 border-r border-t border-lime/60 md:block"
            />
          </figure>

          <ol className="md:col-span-6 md:col-start-7">
            {chapters.map((c, i) => (
              <li
                key={c.title}
                data-reveal
                style={{ "--reveal-i": i } as React.CSSProperties}
                className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-[5rem_1fr]"
              >
                <span className="font-mono text-xs text-mute">0{i + 1}</span>
                <div>
                  <p className="eyebrow mb-3">{c.when}</p>
                  <h3 className="font-display text-3xl font-[400] tracking-tight">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-ivory-2">{c.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <blockquote
            data-reveal
            className="relative md:col-span-6 md:col-start-7 md:mt-8"
          >
            <span aria-hidden className="absolute -left-2 -top-10 font-display text-8xl leading-none text-lime/30">
              &ldquo;
            </span>
            <p className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-[350] italic leading-[1.15] tracking-tight">
              {site.motto}
            </p>
            <footer className="eyebrow mt-5">
              The rule I work by: in learning, in code, in everything I ship.
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
