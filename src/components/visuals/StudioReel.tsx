import Image from "next/image";

import type { Shot } from "@/content/projects";

/** A film strip of real frames from the studio, looping slowly. */
export function StudioReel({ shots }: { shots: Shot[] }) {
  const frames = [...shots, ...shots];
  return (
    <div className="group/reel relative overflow-hidden rounded-[2px] border border-line bg-[#0a0a0a] py-5">
      <Sprockets />
      <div
        className="no-scrollbar overflow-x-auto motion-safe:overflow-hidden"
        tabIndex={0}
        role="region"
        aria-label="Studio frames, scroll horizontally"
      >
        <ul
          className="flex w-max gap-3 px-3 motion-safe:animate-[marquee_70s_linear_infinite] motion-safe:group-hover/reel:[animation-play-state:paused]"
        >
          {frames.map((s, i) => (
            <li
              key={i}
              aria-hidden={i >= shots.length ? true : undefined}
              className="relative h-44 shrink-0 overflow-hidden rounded-[2px] bg-ivory/5 md:h-60"
              style={{ aspectRatio: `${s.src.width} / ${s.src.height}` }}
            >
              <Image
                src={s.src}
                alt={i >= shots.length ? "" : s.alt}
                placeholder="blur"
                sizes="(min-width: 768px) 420px, 300px"
                className="h-full w-full object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
      <Sprockets bottom />
    </div>
  );
}

function Sprockets({ bottom = false }: { bottom?: boolean }) {
  return (
    <div
      aria-hidden
      className={`absolute inset-x-0 ${bottom ? "bottom-1.5" : "top-1.5"} h-2 bg-[repeating-linear-gradient(90deg,rgba(236,231,221,0.14)_0_10px,transparent_10px_22px)]`}
    />
  );
}
