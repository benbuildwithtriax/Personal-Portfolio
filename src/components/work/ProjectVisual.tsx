import type { Project } from "@/content/projects";
import { AgentPipeline } from "@/components/visuals/AgentPipeline";
import { BrowserFrame } from "@/components/visuals/BrowserFrame";
import { PhoneFrame } from "@/components/visuals/PhoneFrame";
import { StudioReel } from "@/components/visuals/StudioReel";
import { Storefront } from "@/components/visuals/Storefront";
import { SchemaDiagram } from "@/components/visuals/SchemaDiagram";

/** Each project gets its own visual language, built from real material. */
export function ProjectVisual({ project, compact = false }: { project: Project; compact?: boolean }) {
  switch (project.visual) {
    case "pipeline":
      return <AgentPipeline compact={compact} />;
    case "browser": {
      const full = project.fullPage ?? project.shots[0];
      const phone = project.shots.find((s) => s.device === "mobile");
      return (
        <div className="relative pb-[10%] pr-[6%]">
          <BrowserFrame src={full.src} alt={full.alt} url="triax.com.ng" />
          {phone && (
            <PhoneFrame
              src={phone.src}
              alt={phone.alt}
              className="absolute bottom-0 right-0 w-[23%] rotate-[2deg]"
            />
          )}
        </div>
      );
    }
    case "reel":
      return <StudioReel shots={project.shots} />;
    case "storefront":
      return <Storefront shots={project.shots} />;
    case "schema":
      return <SchemaDiagram />;
  }
}
