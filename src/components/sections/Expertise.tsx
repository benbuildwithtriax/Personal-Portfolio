import { SectionHeader } from "./SectionHeader";
import { EvidenceMap } from "./EvidenceMap";
import { EvidenceMatrix } from "./EvidenceMatrix";

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="relative border-t border-line py-[var(--section-y)]">
      <div className="container-x">
        <SectionHeader
          index="02"
          label="Expertise"
          id="expertise-title"
          title="Evidence, not a logo wall."
          accent={["Evidence,"]}
          intro={
            <p>
              Every skill here is linked to the projects whose code uses it, and grouped by how far it
              has gone: running in production, built and tested in a complete project, or a
              foundation I&rsquo;m still building on. Select a skill to see its evidence, or a
              project to see its stack.
            </p>
          }
        />
        <div data-reveal className="mt-[calc(var(--block-y)*0.7)]">
          <EvidenceMap table={<EvidenceMatrix />} />
        </div>
      </div>
    </section>
  );
}
