const STAGE = "(min-height: 36rem) and";

/**
 * `sizes` for a preview image: its width on the pinned stage (which stops
 * growing at 1440px), then its width in the phone and tablet panels. The
 * condition matches the `stage` variant in globals.css.
 */
export const stageSizes = (px: number, vw: number, panel: string) =>
  `${STAGE} (min-width: 90rem) ${px}px, ${STAGE} (min-width: 64rem) ${vw}vw, ${panel}`;
