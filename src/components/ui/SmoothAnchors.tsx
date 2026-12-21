"use client";

import { useEffect } from "react";

/**
 * Links to a section of the current page scroll smoothly; nothing else does.
 * A site-wide smooth scroll would also animate the browser's own scroll
 * restoration, so Back would fly down from the top of the page.
 */
export function SmoothAnchors() {
  useEffect(() => {
    const root = document.documentElement;
    let timer = 0;
    const off = () => {
      window.clearTimeout(timer);
      delete root.dataset.smooth;
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a?.hash || a.pathname !== window.location.pathname) return;
      root.dataset.smooth = "";
      window.clearTimeout(timer);
      timer = window.setTimeout(off, 1500);
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", off);
    return () => {
      off();
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", off);
    };
  }, []);
  return null;
}
