/**
 * Theme state lives on <html data-theme>, set before first paint by an inline
 * script (see layout.tsx), so there is no flash of the wrong theme. Dark is
 * the default; a visitor's choice is remembered in localStorage.
 */
export type Theme = "dark" | "light";

const KEY = "theme";
const EVENT = "themechange";
const META: Record<Theme, string> = { dark: "#0d0e10", light: "#f4f0e8" };

/** Inline, render-blocking script for <head>: applies a saved theme. */
export const themeInitScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('${KEY}')==='light'){d.dataset.theme='light';d.style.colorScheme='light'}}catch(e){}})()`;

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function getServerTheme(): Theme {
  return "dark";
}

export function subscribeTheme(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function syncThemeMeta(theme: Theme = getTheme()) {
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", META[theme]);
}

function commit(theme: Theme) {
  const root = document.documentElement;
  if (theme === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;
  root.style.colorScheme = theme;
  syncThemeMeta(theme);
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* private mode: the choice just isn't remembered */
  }
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Switch theme. With an origin point (the lamp's pull knob), light spreads
 * out from it, and darkness is drawn back into it, using a view transition.
 * Without motion support or with reduced motion, the switch is instant.
 */
export function setTheme(theme: Theme, origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!origin || reduce || typeof document.startViewTransition !== "function") {
    commit(theme);
    return;
  }

  const { x, y } = origin;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const lightOn = theme === "light";
  root.dataset.themeSwitch = lightOn ? "on" : "off";

  const vt = document.startViewTransition(() => commit(theme));
  vt.ready
    .then(() => {
      const small = `circle(0px at ${x}px ${y}px)`;
      const big = `circle(${r}px at ${x}px ${y}px)`;
      root.animate(
        { clipPath: lightOn ? [small, big] : [big, small] },
        {
          duration: lightOn ? 820 : 640,
          easing: lightOn ? "cubic-bezier(0.22, 1, 0.36, 1)" : "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: lightOn ? "::view-transition-new(root)" : "::view-transition-old(root)",
          fill: "forwards",
        },
      );
    })
    .catch(() => {});
  vt.finished.finally(() => delete root.dataset.themeSwitch);
}
