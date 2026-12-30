import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";

import { getProject, liveLink, projects, sourceLink, type Project } from "@/content/projects";
import { site } from "@/content/site";
import { CaseBar, CaseEnd } from "@/components/work/case/CaseNav";
import { CaseLead, CaseFeature } from "@/components/work/case/CaseShowcase";
import { BrowserFrame } from "@/components/visuals/BrowserFrame";
import { PhoneFrame } from "@/components/visuals/PhoneFrame";
import { SplitText } from "@/components/ui/SplitText";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/work/${project.slug}`,
      title: `${project.title} — ${site.name}`,
      description: project.summary,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${site.name}`,
      description: project.summary,
    },
  };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const jsonLd = {
"@context": "https://schema.org",
"@type": project.id === "studio" ? "CreativeWork" : "SoftwareSourceCode",
    name: project.title,
    description: project.summary,
    url: `${site.url}/work/${project.slug}`,
    author: { "@type": "Person", name: site.name, url: site.url },
    ...(sourceLink(project)
      ? {
          codeRepository: sourceLink(project)!.href,
          programmingLanguage: project.language,
        }
      : {}),
    ...(liveLink(project) ? { sameAs: liveLink(project)!.href } : {}),
    keywords: project.stack.join(", "),
  };

  return (
    <ViewTransition
      enter={{ "nav-forward": "case-forward", "nav-back": "case-back", default: "page-in" }}
      exit={{ "nav-forward": "case-forward", "nav-back": "case-back", default: "page-out" }}
      default="none"
    >
      <main id="main" className="pt-[var(--nav-h)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <CaseBar project={project} />
        <article aria-labelledby="case-title">
          <header className="container-x">
            <div className="mt-10 grid gap-6 md:mt-20 md:grid-cols-12 md:gap-8">
              <p className="eyebrow md:col-span-3 md:pt-5">
                <span className="text-lime">{project.index}</span> / {String(projects.length).padStart(2, "0")} — {project.category}
              </p>
              <div className="md:col-span-9">
                <ViewTransition name={`title-${project.slug}`} share="morph" default="none">
                  <h1
                    id="case-title"
                    className="w-fit font-display text-[clamp(2.8rem,8vw,7.5rem)] font-[400] leading-[0.94] tracking-[-0.035em]"
                  >
                    {project.title}
                  </h1>
                </ViewTransition>
                <p className="mt-8 max-w-[44rem] text-xl leading-relaxed text-ivory-2 opacity-0 [animation:fade-up_1s_var(--ease-out-expo)_0.25s_forwards] motion-reduce:opacity-100">
                  {project.summary}
                </p>
                <OpenLinks project={project} only="live" className="mt-9 opacity-0 [animation:fade-up_1s_var(--ease-out-expo)_0.4s_forwards] motion-reduce:opacity-100" />
              </div>
            </div>

            <dl className="mt-14 grid gap-6 border-y border-line py-8 sm:grid-cols-2 md:ml-[25%] md:grid-cols-4">
              <Meta label="Role">{project.role}</Meta>
              <Meta label="Timeline">{project.period}</Meta>
              <Meta label="Status">{project.status}</Meta>
              <Meta label="Source">
                {sourceLink(project) ? (
                  <ul className="space-y-1">
                    {project.links.filter((l) => l.kind === "source").map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline text-lime"
                        >
                          {l.label} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {project.privateNote ? (
                  <span className={sourceLink(project) ? "mt-2 block text-mute" : "text-mute"}>
                    {project.privateNote}
                  </span>
                ) : null}
              </Meta>
            </dl>
          </header>

          <CaseLead project={project} />

          <section aria-labelledby="overview-title" className="container-x mt-[var(--block-y)] grid gap-8 md:grid-cols-12">
            <h2 id="overview-title" className="eyebrow md:col-span-3 md:pt-2">
              Overview
            </h2>
            <div className="space-y-6 md:col-span-7">
              {project.overview.map((p, k) => (
                <p key={k} data-reveal className="text-lg leading-relaxed text-ivory-2 first:text-xl first:text-ivory md:first:text-2xl md:first:leading-snug">
                  {p}
                </p>
              ))}
              <aside
                data-reveal
                className="mt-10 border-l-2 border-lime bg-ink-2 px-6 py-5"
                aria-label="Contribution"
              >
                <p className="eyebrow mb-2 text-lime">My contribution</p>
                <p className="leading-relaxed text-ivory">{project.contribution}</p>
              </aside>
            </div>
          </section>

          <CaseFeature project={project} />

          <section aria-labelledby="decisions-title" className="container-x mt-[var(--block-y)]">
            <div className="grid gap-8 md:grid-cols-12">
              <p className="eyebrow md:col-span-3 md:pt-4">Engineering decisions</p>
              <SplitText
                as="h2"
                id="decisions-title"
                text="The choices that shaped it."
                accent={["shaped"]}
                className="weight-shift font-display text-[clamp(2.2rem,5vw,4.5rem)] font-[400] leading-[1] tracking-[-0.03em] md:col-span-9"
              />
            </div>
            <ol className="mt-14 grid border-l border-t border-line md:ml-[25%] md:grid-cols-2">
              {project.decisions.map((d, k) => (
                <li
                  key={d.title}
                  data-reveal
                  style={{ "--reveal-i": k % 2 } as React.CSSProperties}
                  className="border-b border-r border-line p-7 md:p-9"
                >
                  <p className="font-mono text-xs text-lime">{String(k + 1).padStart(2, "0")}</p>
                  <h3 className="mt-4 font-display text-2xl tracking-tight">{d.title}</h3>
                  <p className="mt-3 leading-relaxed text-ivory-2">{d.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="evidence" aria-labelledby="evidence-title" className="scroll-mt-8 mt-[var(--block-y)] border-y border-line bg-ink-2 py-[calc(var(--block-y)*0.8)]">
            <div className="container-x">
              <h2 id="evidence-title" className="eyebrow">
                Evidence
              </h2>
              <dl className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
                {project.metrics.map((m, k) => (
                  <div
                    key={m.label}
                    data-reveal
                    style={{ "--reveal-i": k } as React.CSSProperties}
                    className="flex flex-col-reverse gap-3 border-t border-line pt-5"
                  >
                    <dt>
                      <span className="block text-sm text-ivory">{m.label}</span>
                      {m.detail ? <span className="mt-1 block text-xs leading-snug text-mute">{m.detail}</span> : null}
                    </dt>
                    <dd className="font-display text-[clamp(2.2rem,3.4vw,3.25rem)] leading-none tracking-tight">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {project.id === "website" && <Gallery project={project} />}

          <section aria-labelledby="stack-title" className="container-x mt-[var(--block-y)] grid gap-8 md:grid-cols-12">
            <h2 id="stack-title" className="eyebrow md:col-span-3 md:pt-2">
              Stack
            </h2>
            <ul data-reveal className="flex flex-wrap gap-2 md:col-span-9">
              {project.stack.map((s) => (
                <li key={s} className="rounded-full border border-line-strong px-4 py-2 font-mono text-xs text-ivory-2">
                  {s}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="limits-title" className="container-x mt-20 grid gap-8 md:grid-cols-12">
            <h2 id="limits-title" className="eyebrow md:col-span-3 md:pt-2">
              Known limits
            </h2>
            <ul className="space-y-4 md:col-span-7">
              {project.limitations.map((l) => (
                <li key={l} data-reveal className="flex gap-4 leading-relaxed text-ivory-2">
                  <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-ember" />
                  {l}
                </li>
              ))}
            </ul>
          </section>

          {project.links.length > 0 && (
            <section aria-labelledby="open-title" className="container-x mt-20 grid gap-8 md:grid-cols-12">
              <h2 id="open-title" className="eyebrow md:col-span-3 md:pt-4">
                {liveLink(project) ? "See it running" : "Read the code"}
              </h2>
              <OpenLinks project={project} reveal className="md:col-span-9" />
            </section>
          )}

          <CaseEnd project={project} />
        </article>
      </main>
    </ViewTransition>
  );
}

/** The way out to the running software and its source, where they are public. */
function OpenLinks({
  project,
  only,
  reveal = false,
  className = "",
}: {
  project: Project;
  only?: "live";
  reveal?: boolean;
  className?: string;
}) {
  const links = project.links.filter((l) => !only || l.kind === only);
  if (!links.length) return null;
  return (
    <ul data-reveal={reveal ? "" : undefined} className={`flex flex-wrap items-center gap-x-7 gap-y-4 ${className}`}>
      {links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Open"
            className={
              l.kind === "live"
                ? "group inline-flex min-h-12 items-center gap-3 rounded-full bg-lime px-6 text-sm font-medium text-ink transition-colors duration-300 hover:bg-ivory"
                : "link-underline inline-flex min-h-11 items-center text-sm text-ivory-2 hover:text-ivory"
            }
          >
            {l.label}
            <span aria-hidden className={l.kind === "live" ? "transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" : ""}>
              ↗
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="eyebrow mb-2">{label}</dt>
      <dd className="text-sm leading-relaxed text-ivory">{children ?? "—"}</dd>
    </div>
  );
}

function Gallery({ project }: { project: Project }) {
  const desktop = project.shots.filter((s) => s.device === "desktop");
  // Phone captures are shown in the viewer at the top of the page.
  const mobile = project.id === "website" ? [] : project.shots.filter((s) => s.device === "mobile");
  const stills = project.shots.filter((s) => s.device === "still");
  const url = project.id === "website" ? "triax.com.ng" : "127.0.0.1:5500 · local demo data";

  return (
    <section aria-labelledby="gallery-title" className="container-x mt-[var(--block-y)]">
      <div className="grid gap-8 md:grid-cols-12">
        <h2 id="gallery-title" className="eyebrow md:col-span-3 md:pt-2">
          {stills.length ? "Frames from the studio" : "Real screens"}
        </h2>
        <p className="max-w-[36rem] text-ivory-2 md:col-span-9">
          {stills.length
            ? "Stills rendered by the studio's own engine: storyboard frames, the approved cast system and the mascot's development sheets."
            : project.id === "website"
              ? "Captured from the live site on 18 December 2026."
              : "Captured from the application running locally against demo data."}
        </p>
      </div>

      {desktop.length > 0 && (
        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {desktop.map((s, k) => (
            <figure key={k} data-reveal style={{ "--reveal-i": k % 2 } as React.CSSProperties} className={k === 0 ? "md:col-span-2" : ""}>
              <BrowserFrame
                src={s.src}
                alt={s.alt}
                url={url}
                scrollable={false}
                sizes={k === 0 ? "(min-width: 768px) 90vw, 92vw" : "(min-width: 768px) 45vw, 92vw"}
              />
              <figcaption className="mt-4 font-mono text-xs text-mute">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {mobile.length > 0 && (
        <div className="mt-20 flex flex-wrap justify-center gap-8 md:gap-14">
          {mobile.map((s, k) => (
            <figure key={k} data-reveal style={{ "--reveal-i": k } as React.CSSProperties} className="w-[42%] max-w-[16rem] md:w-[20%]">
              <PhoneFrame src={s.src} alt={s.alt} />
              <figcaption className="mt-4 text-center font-mono text-xs text-mute">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {stills.length > 0 && (
        <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-6">
          {stills.map((s, k) => {
            const span = k < 3 ? "md:col-span-2" : "md:col-span-3";
            return (
              <figure key={k} data-reveal style={{ "--reveal-i": k % 3 } as React.CSSProperties} className={span}>
                <div className="overflow-hidden rounded-[2px] border border-line bg-ivory/5">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    placeholder="blur"
                    sizes={k < 3 ? "(min-width: 768px) 30vw, 92vw" : "(min-width: 768px) 46vw, 92vw"}
                    className="h-auto w-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-xs text-mute">{s.caption}</figcaption>
              </figure>
            );
          })}
        </div>
      )}
    </section>
  );
}
