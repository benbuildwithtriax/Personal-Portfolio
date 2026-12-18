import type { Project } from "@/content/projects";
import { AgentFlow } from "@/components/visuals/AgentFlow";
import { BrowserFrame } from "@/components/visuals/BrowserFrame";
import { PhoneFrame } from "@/components/visuals/PhoneFrame";
import { StudioCollage } from "@/components/visuals/StudioCollage";
import { Storefront } from "@/components/visuals/Storefront";
import { HabitTrace } from "@/components/visuals/HabitTrace";

/**
 * Each project's composition on the home page stage: one visual language per
 * project, built only from genuine material. `active` is true while the
 * project holds the stage (always true in the stacked mobile layout).
 */
export function StageVisual({ project, active }: { project: Project; active: boolean }) {
  switch (project.id) {
    case "agent":
      return <AgentFlow compact active={active} />;
    case "website": {
      const full = project.fullPage ?? project.shots[0];
      const phone = project.shots.find((s) => s.device === "mobile");
      return (
        <div className="relative pb-[9%] pr-[7%]">
          <BrowserFrame src={full.src} alt={full.alt} url="triax.com.ng" autoScroll scrollable={false} />
          {phone && (
            <PhoneFrame
              src={phone.src}
              alt={phone.alt}
              className="absolute bottom-0 right-0 w-[22%] rotate-[2deg] transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] [[data-active]_&]:-translate-y-[6%] [[data-active]_&]:rotate-[4deg]"
            />
          )}
        </div>
      );
    }
    case "studio":
      return <StudioCollage shots={project.shots} />;
    case "shop":
      return <Storefront shots={project.shots} />;
    case "habits":
      return <HabitTrace compact />;
  }
}
