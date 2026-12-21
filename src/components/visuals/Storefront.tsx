import Image from "next/image";

import type { Shot } from "@/content/projects";
import { stageSizes } from "@/lib/stageSizes";
import { PhoneFrame } from "./PhoneFrame";

/** Layered genuine screenshots: catalogue, cart and a phone. */
export function Storefront({ shots, eager = false }: { shots: Shot[]; eager?: boolean }) {
  const catalog = shots[0];
  const cart = shots[2];
  const phone = shots.find((s) => s.device === "mobile") ?? shots[0];
  return (
    <div className="group/store relative pb-[12%] pr-[8%]">
      <div className="absolute right-0 top-[8%] w-[72%] -rotate-[1.5deg] overflow-hidden rounded-md border border-line opacity-70 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/store:translate-x-3 group-hover/store:-rotate-[3deg]">
        <Image src={cart.src} alt={cart.alt} placeholder="blur" loading={eager ? "eager" : undefined} sizes={stageSizes(565, 40, "67vw")} className="h-auto w-full" />
      </div>
      <div className="relative w-[86%] overflow-hidden rounded-md border border-line-strong shadow-[0_40px_120px_-40px_var(--shadow-deep)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/store:-translate-y-1">
        <Image src={catalog.src} alt={catalog.alt} placeholder="blur" loading={eager ? "eager" : undefined} sizes={stageSizes(620, 43, "73vw")} className="h-auto w-full" />
      </div>
      <PhoneFrame
        src={phone.src}
        alt={phone.alt}
        eager={eager}
        sizes={stageSizes(180, 13, "(min-width: 640px) 22vw, 26vw")}
        className="absolute bottom-0 right-[4%] w-[24%] max-sm:w-[30%] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/store:-translate-y-3"
      />
    </div>
  );
}
