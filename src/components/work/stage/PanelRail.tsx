"use client";

import { useEffect, useState } from "react";

import { projects } from "@/content/projects";

/**
 * Phones and tablets: a slim index that stays under the header while the
 * projects scroll by. It names the one being read and jumps to any other.
 */
export function PanelRail() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const panels = projects.map((p) => document.getElementById(`project-${p.slug}`));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(panels.indexOf(e.target as HTMLElement));
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    panels.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (k: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Next door: a smooth scroll. Further away: straight there.
    document.getElementById(`project-${projects[k].slug}`)?.scrollIntoView({
      behavior: !reduce && Math.abs(k - active) === 1 ? "smooth" : "instant",
      block: "start",
    });
  };

  return (
    <nav
      aria-label="Projects"
      className="sticky top-[var(--nav-h)] z-30 border-y border-line bg-ink/90 backdrop-blur-xl"
    >
      <ol className="container-x flex">
        {projects.map((p, k) => {
          const on = k === active;
          return (
            <li key={p.slug} className={`relative min-w-0 ${on ? "flex-[3.4]" : "flex-1"}`}>
              <button
                type="button"
                onClick={() => go(k)}
                aria-current={on ? "true" : undefined}
                className={`flex h-12 w-full items-center gap-2 font-mono text-[11px] outline-offset-[-3px] ${
                  on ? "text-ivory" : "justify-center text-mute"
                }`}
              >
                <span className={on ? "text-lime" : ""}>{p.index}</span>{" "}
                <span className={on ? "truncate" : "sr-only"}>{p.shortTitle}</span>
              </button>
              <span
                aria-hidden
                className={`absolute inset-x-0 -bottom-px h-px origin-left bg-lime transition-transform duration-500 ${
                  on ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
