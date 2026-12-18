import { SectionHeader } from "./SectionHeader";
import { EvidenceMatrix } from "./EvidenceMatrix";

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="relative border-t border-line py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          index="02"
          label="Expertise"
          id="expertise-title"
          title="Evidence, not a logo wall."
          accent={["Evidence,"]}
          intro={
            <p>
              Each skill below links to the projects whose code uses it, grouped by how far it has
              gone: running in production, built and tested in a complete project, or still a
              foundation I&rsquo;m building on. Pick a project to see its stack.
            </p>
          }
        />
        <div data-reveal className="mt-16 md:ml-[25%] md:mt-20">
          <EvidenceMatrix />
        </div>
      </div>
    </section>
  );
}
