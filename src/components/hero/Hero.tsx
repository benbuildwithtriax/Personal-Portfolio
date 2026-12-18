import { HeroCanvas } from "./HeroCanvas";
import { HeroMeasure } from "./HeroMeasure";
import { CountUp } from "./CountUp";
import { Magnetic } from "@/components/ui/Magnetic";
import { site } from "@/content/site";

const fadeOut: React.CSSProperties = {
  opacity: "clamp(0, calc(1 - (var(--t) - 0.25) * 2.4), 1)" as unknown as number,
  transform: "translate3d(0, calc(var(--t) * -9vh), 0)",
};
const fadeIn: React.CSSProperties = {
  opacity: "clamp(0, calc((var(--t) - 0.55) * 3), 1)" as unknown as number,
  transform: "translate3d(0, calc((1 - var(--t)) * 4vh), 0)",
};

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative motion-safe:h-[165vh] motion-reduce:h-auto"
      style={{ "--t": 0 } as React.CSSProperties}
    >
      <div className="sticky top-0 h-dvh min-h-[40rem] overflow-hidden motion-reduce:relative">
        <HeroCanvas targetId="top" />

        {/* Soft vignette so text stays legible over the lattice. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_60%,color-mix(in_oklab,var(--color-ink)_85%,transparent),transparent_60%)]"
        />

        <div className="container-x relative flex h-full flex-col justify-end pb-[max(2.5rem,7vh)] pt-[calc(var(--nav-h)+2rem)] md:justify-center md:pb-0">
          <div style={fadeOut} className="max-w-[62rem]">
            <p className="eyebrow mb-8 flex flex-wrap gap-x-4 gap-y-1 opacity-0 [animation:fade-up_1s_var(--ease-out-expo)_0.2s_forwards] motion-reduce:opacity-100">
              <span className="text-ivory">{site.role}</span>
              <span aria-hidden>/</span>
              <span>{site.currentPosition}</span>
              <span aria-hidden className="hidden sm:inline">/</span>
              <span className="hidden sm:inline">{site.location}</span>
            </p>

            <div className="relative">
              {/* Crop marks: the headline framed like a drawing being measured. */}
              <span aria-hidden className="crop-marks pointer-events-none absolute -inset-x-5 -inset-y-4 hidden md:block">
                <span /><span /><span /><span />
              </span>
              {/* Painted on the first frame (no JS needed): the words only
                  come into focus, so the headline is the page's LCP at once. */}
              <h1 id="hero-title" className="font-display text-[clamp(3.1rem,10.5vw,10.5rem)] font-[350] leading-[0.92] tracking-[-0.035em]">
                <span className="sr-only">Ben Okwulu: </span>
                <span className="hero-word mr-[0.22em]" style={{ "--w": 0 } as React.CSSProperties}>Built.</span>
                <span id="hero-measured" className="hero-word" style={{ "--w": 1 } as React.CSSProperties}>Measured.</span>
                <br />
                <span className="hero-word mr-[0.22em]" style={{ "--w": 2 } as React.CSSProperties}>Built</span>
                <span className="hero-word italic text-lime" style={{ "--w": 3 } as React.CSSProperties}>again.</span>
              </h1>
              <HeroMeasure anchorId="hero-measured" />
            </div>

            <div className="mt-8 grid gap-8 opacity-0 [animation:fade-up_1.1s_var(--ease-out-expo)_0.75s_forwards] motion-reduce:opacity-100 md:mt-12 md:grid-cols-[minmax(0,30rem)_auto] md:items-end md:gap-16">
              <p className="max-w-[30rem] text-base leading-relaxed text-ivory-2 md:text-lg">
                I&rsquo;m <strong className="font-medium text-ivory">Ben Okwulu</strong>, a software developer
                building AI systems, backends and web products. Then I measure them, fix what the
                numbers expose, and build them again.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href="#work"
                    data-cursor="Explore"
                    className="group inline-flex items-center gap-3 rounded-full bg-lime px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-ivory"
                  >
                    Explore the work
                    <span aria-hidden className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0.5">↓</span>
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href="#contact"
                    className="inline-flex items-center rounded-full border border-line-strong px-6 py-3.5 text-sm transition-colors duration-300 hover:border-ivory"
                  >
                    Get in touch
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>

          {/* Revealed as the lattice becomes a system graph. */}
          <div
            style={fadeIn}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-[calc(var(--nav-h)+2rem)] motion-reduce:hidden md:top-auto md:bottom-[12vh]"
          >
            <div className="container-x">
              <p className="max-w-[24rem] font-display text-[clamp(1.6rem,3.2vw,2.75rem)] font-[350] leading-[1.08] tracking-tight">
                Chemistry taught me the method.{" "}
                <span className="italic text-lime">Software gave me the material.</span>
              </p>
              <p className="eyebrow mt-4">From molecules to systems</p>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 hidden border-t border-line md:block">
            <div className="container-x flex h-14 items-center justify-between font-mono text-xs text-mute">
              <p>
                <span className="text-ivory">
                  <CountUp to={site.commitsSinceJuly} />
                </span>{" "}
                commits since July 2026
              </p>
              <p className="flex items-center gap-3">
                Scroll
                <span aria-hidden className="relative block h-6 w-px overflow-hidden bg-line">
                  <span className="absolute inset-x-0 top-0 h-2 bg-lime motion-safe:animate-[scroll-hint_2s_var(--ease-in-out-quart)_infinite]" />
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
