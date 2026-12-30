import Image, { type StaticImageData } from "next/image";

import { FramePause } from "./FramePause";

/**
 * A browser window around a genuine full-page screenshot. Hovering (or
 * focusing) scrolls through the captured page. With autoScroll, it also
 * scrolls slowly on its own while an ancestor carries data-active (see
 * InView), with a pause control, and never under reduced motion.
 */
export function BrowserFrame({
  src,
  alt,
  url,
  priority = false,
  eager = false,
  scrollable = true,
  autoScroll = false,
  sizes = "(min-width: 1024px) 55vw, 92vw",
}: {
  src: StaticImageData;
  alt: string;
  url: string;
  priority?: boolean;
  /** Load now rather than when scrolled to (e.g. about to come on stage). */
  eager?: boolean;
  scrollable?: boolean;
  autoScroll?: boolean;
  sizes?: string;
}) {
  const long = scrollable || autoScroll;
  return (
    <div data-frame className="overflow-hidden rounded-md border border-line-strong bg-ink-3 shadow-[0_40px_120px_-40px_var(--shadow-deep)]">
      <div className="flex h-9 items-center gap-2 border-b border-line px-3.5">
        <span className="size-2.5 rounded-full bg-ivory/20" />
        <span className="size-2.5 rounded-full bg-ivory/20" />
        <span className="size-2.5 rounded-full bg-ivory/20" />
        <span className="ml-3 min-w-0 flex-1 truncate rounded-sm bg-ink-4 px-3 py-1 text-center font-mono text-[11px] text-ivory-2">
          {url}
        </span>
        {autoScroll && <FramePause />}
      </div>
      <div
        tabIndex={scrollable ? 0 : undefined}
        aria-label={scrollable ? `${alt}. Hover or focus to scroll the page.` : undefined}
        role={scrollable ? "img" : undefined}
        className="group/frame @container relative aspect-[16/10] overflow-hidden"
      >
        <Image
          src={src}
          alt={scrollable ? "" : alt}
          placeholder="blur"
          priority={priority}
          loading={eager ? "eager" : undefined}
          sizes={sizes}
          className={`w-full ${
            long
              ? `absolute inset-x-0 top-0 h-auto ${autoScroll ? "frame-autoscroll " : ""}${scrollable ? "transition-transform duration-[6s] ease-[cubic-bezier(0.45,0,0.55,1)] group-hover/frame:translate-y-[calc(-100%+62.5cqw)] group-focus-visible/frame:translate-y-[calc(-100%+62.5cqw)]" : ""}`
              : "h-full object-cover object-top"
          }`}
        />
      </div>
    </div>
  );
}
