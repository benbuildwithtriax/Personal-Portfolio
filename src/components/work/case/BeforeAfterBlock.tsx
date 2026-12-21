import homeBefore from "@/assets/work/triax/before/home-desktop.webp";
import aboutBefore from "@/assets/work/triax/before/about-desktop.webp";
import productsBefore from "@/assets/work/triax/before/products-desktop.webp";
import servicesBefore from "@/assets/work/triax/before/services-desktop.webp";
import homeAfter from "@/assets/work/triax/home-desktop.webp";
import aboutAfter from "@/assets/work/triax/about-desktop.webp";
import productsAfter from "@/assets/work/triax/products-desktop.webp";
import servicesAfter from "@/assets/work/triax/services-desktop.webp";

import { BeforeAfter, type Pair } from "./BeforeAfter";
import { Block } from "./Block";

export const pairs: Pair[] = [
  { page: "Home", before: homeBefore, after: homeAfter, alt: "hero headline with a photo card, then with the canvas globe and product tiles" },
  { page: "About", before: aboutBefore, after: aboutAfter, alt: "hero headline with a team photo, then with an animated map of the offices" },
  { page: "Products", before: productsBefore, after: productsAfter, alt: "hero headline with a photo, then with the rotating product carousel" },
  { page: "Services", before: servicesBefore, after: servicesAfter, alt: "hero headline with a photo, then with the circuit-board delivery engine" },
];

/**
 * The codebase as inherited against the site as it is now. The "before"
 * side is the repository's first commit run locally, not the live site of
 * that date.
 */
export function BeforeAfterBlock() {
  return (
    <Block
      eyebrow="Inherited → current"
      title="The codebase I inherited, and what it became."
      intro="The same pages at the same size. Drag the divider, or focus it and use the arrow keys."
    >
      <div data-reveal>
        <BeforeAfter
          pairs={pairs}
          note="As inherited: the repository's first commit (b0e23f6, 21 October 2026) built and run locally on 18 December 2026, with the content bundled in that commit. It shows the state of the code I took over, not a record of the live website on that date. Current implementation: captured from triax.com.ng on 18 December 2026."
        />
      </div>
    </Block>
  );
}
