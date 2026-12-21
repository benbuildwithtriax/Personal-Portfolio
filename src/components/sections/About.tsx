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

const method = [
  { name: "Change one variable", lab: "One reagent or condition at a time.", code: "One decision per change, so its effect can be seen." },
  { name: "Measure", lab: "Record what happens.", code: "An evaluation set, a test suite, a lab performance run." },
  { name: "Repeat", lab: "Until the result holds.", code: "Until the numbers hold, then build again." },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-[var(--section-y)]">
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
                sizes="(min-width: 1440px) 536px, (min-width: 768px) 38vw, 90vw"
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

          {/* The method, carried from the lab into software. */}
          <figure data-reveal className="md:col-span-6 md:col-start-7 md:mt-6">
            <figcaption className="eyebrow">The method, carried over</figcaption>
            <ol className="relative mt-5 grid grid-cols-3 border-y border-line">
              {method.map((step, i) => (
                <li key={step.name} className="border-line py-5 pr-3 [&:not(:first-child)]:border-l [&:not(:first-child)]:pl-4">
                  <p className="font-mono text-[10px] text-lime">0{i + 1}</p>
                  <p className="mt-2 font-display text-[1.35rem] leading-tight tracking-tight md:text-2xl">{step.name}</p>
                  <dl className="mt-3 space-y-2 text-[12.5px] leading-snug">
                    <div>
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-mute">Lab</dt>
                      <dd className="text-ivory-2">{step.lab}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-mute">Code</dt>
                      <dd className="text-ivory-2">{step.code}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
            {/* The loop back to the start. */}
            <svg aria-hidden viewBox="0 0 600 26" preserveAspectRatio="none" className="mt-1 h-6 w-full">
              <path d="M560 2 C 560 20, 560 22, 540 22 L 60 22 C 40 22, 40 20, 40 6" className="flow-dash fill-none stroke-lime/60" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <path d="M35 10 L40 3 L45 10" className="fill-none stroke-lime/60" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
          </figure>
        </div>
      </div>
    </section>
  );
}
