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
          title="Five projects, examined closely."
          accent={["examined"]}
          intro={
            <p>
              Each one is described from its code: what it does, the decisions behind it, the
              numbers it was measured against, and where it still falls short.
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
