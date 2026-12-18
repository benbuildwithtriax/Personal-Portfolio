"use client";

import { useEffect, useRef } from "react";

/**
 * Sets data-active on its element while it is on screen, so CSS animations
 * inside it (auto-scrolling previews, galleries) run only when visible.
 */
export function InView({
  children,
  className,
  margin = "0px",
}: {
  children: React.ReactNode;
  className?: string;
  margin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.dataset.active = "";
        else delete el.dataset.active;
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
