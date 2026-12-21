import Image from "next/image";

import type { Shot } from "@/content/projects";
import { stageSizes } from "@/lib/stageSizes";

/**
 * A layered studio desk of approved stills: a storyboard frame on top, the
 * cast sheet and mascot turnaround beneath, a second frame pinned to the side.
 * Inside an element with data-active the sheets fan out slightly.
 */
export function StudioCollage({ shots, eager = false }: { shots: Shot[]; eager?: boolean }) {
  const pick = (caption: string) => shots.find((s) => s.caption.includes(caption)) ?? shots[0];
  const board = pick("compound");
  const car = pick("Emeka");
  const cast = pick("line-up");
  const mascot = pick("turnaround");

  const load = eager ? "eager" : undefined;
  const sheet =
    "absolute overflow-hidden rounded-[3px] border border-line-strong bg-ink-3 shadow-[0_30px_80px_-30px_var(--shadow-deep)] transition-transform duration-[1.2s] ease-[var(--ease-out-expo)]";

  return (
    <div className="studio-collage relative aspect-[16/11] w-full">
      <figure className={`${sheet} left-[2%] top-[4%] w-[46%] -rotate-[4deg] [[data-active]_&]:-translate-x-[4%] [[data-active]_&]:-rotate-[6deg]`}>
        <Image src={cast.src} alt={cast.alt} placeholder="blur" loading={load} sizes={stageSizes(360, 25, "43vw")} className="h-auto w-full" />
      </figure>
      <figure className={`${sheet} right-[2%] top-[0%] w-[40%] rotate-[3deg] [[data-active]_&]:translate-x-[3%] [[data-active]_&]:rotate-[5deg]`}>
        <Image src={mascot.src} alt={mascot.alt} placeholder="blur" loading={load} sizes={stageSizes(312, 22, "38vw")} className="h-auto w-full" />
      </figure>
      <figure className={`${sheet} left-[12%] top-[26%] z-10 w-[64%] -rotate-[0.5deg] [[data-active]_&]:-translate-y-[2%]`}>
        <Image src={board.src} alt={board.alt} placeholder="blur" loading={load} sizes={stageSizes(500, 35, "60vw")} className="h-auto w-full" />
        <figcaption className="absolute left-2 top-2 rounded-sm bg-ink/80 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ivory-2 backdrop-blur">
          Storyboard · ep. 004
        </figcaption>
      </figure>
      <figure className={`${sheet} bottom-[2%] right-[4%] z-20 w-[36%] rotate-[2.5deg] [[data-active]_&]:translate-y-[-4%] [[data-active]_&]:rotate-[4deg]`}>
        <Image src={car.src} alt={car.alt} placeholder="blur" loading={load} sizes={stageSizes(282, 20, "34vw")} className="h-auto w-full" />
      </figure>
      {/* Registration marks, as on a print sheet. */}
      <span aria-hidden className="absolute bottom-[6%] left-[6%] font-mono text-[10px] tracking-[0.14em] text-mute max-xl:hidden">
        ⌖ RENDERED BY CODE · 1080P · ~0.25 S/FRAME
      </span>
    </div>
  );
}
