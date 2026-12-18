import { projects } from "@/content/projects";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { ProjectBand } from "./ProjectBand";

export function WorkIndex() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative border-t border-line pt-28 md:pt-40">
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
        <nav aria-label="Projects" className="mt-16 md:ml-[25%]">
          <ol className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-mute">
            {projects.map((p) => (
              <li key={p.slug}>
                <a href={`#band-${p.slug}`} className="link-underline hover:text-ivory">
                  <span className="text-lime">{p.index}</span> {p.shortTitle}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-16">
          {projects.map((p, i) => (
            <ProjectBand key={p.slug} project={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
