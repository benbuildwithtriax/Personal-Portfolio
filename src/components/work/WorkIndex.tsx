import { SectionHeader } from "@/components/sections/SectionHeader";
import { ProjectPanels } from "./stage/ProjectPanels";
import { ProjectStage } from "./stage/ProjectStage";

export function WorkIndex() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative border-t border-line pt-[var(--section-y)]">
      <div className="container-x">
        <SectionHeader
          index="03"
          label="Selected projects"
          id="work-title"
          title="Eight projects, examined closely."
          accent={["examined"]}
          intro={
            <p>
              Each one is described from its code: what it does, the decisions behind it, the
              numbers it was measured against, and where it still falls short. Five come from my
              work at Triax and the learning around it. Two are independent experiments, each an
              idea followed until it ran. One is a store for a fashion label. Five of the eight are
              live to open.
            </p>
          }
        />
      </div>
      <div className="mt-[calc(var(--block-y)*0.6)]">
        <ProjectStage />
        <ProjectPanels />
      </div>
    </section>
  );
}
