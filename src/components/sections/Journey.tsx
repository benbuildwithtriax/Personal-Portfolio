import { SectionHeader } from "./SectionHeader";
import { JourneyLog } from "./JourneyLog";

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="relative border-t border-line py-[var(--section-y)]">
      <div className="container-x">
        <SectionHeader
          index="04"
          label="Journey"
          id="journey-title"
          title="git log --since=2018"
          accent={["--since=2018"]}
          intro={
            <p>
              From a chemistry lab to shipped software. Every date here is from my CV or from git
              history, and the hashes are real first commits. It&rsquo;s a short log so far, and
              that&rsquo;s the point: it moves quickly, and every entry shipped something.
            </p>
          }
        />
        <JourneyLog />
      </div>
    </section>
  );
}
