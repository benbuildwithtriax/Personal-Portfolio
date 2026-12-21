"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { nav, site } from "@/content/site";

import { ThemeLamp } from "./ThemeLamp";

export function SiteNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);
  // Close the menu when the route changes (state adjusted during render).
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
  }
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Transparent over the hero, solid once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Which section is being read (home page only).
  useEffect(() => {
    if (!isHome) return;
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((s) => io.observe(s));
    const onTop = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive(null);
    };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [isHome, pathname]);

  // Menu: lock scroll, focus the first link, Escape closes, focus returns.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && menuRef.current) {
        const items = Array.from(
          menuRef.current.querySelectorAll<HTMLElement>("a, button"),
        );
        const all = [toggleRef.current!, ...items];
        const i = all.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          all[all.length - 1].focus();
        } else if (!e.shiftKey && i === all.length - 1) {
          e.preventDefault();
          all[0].focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const toggle = toggleRef.current;
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`);
  const current = isHome ? active : pathname.startsWith("/work") ? "work" : null;
  const solid = scrolled || !isHome || open;

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid
          ? "border-b border-line bg-ink/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="container-x flex h-[var(--nav-h)] items-center justify-between"
      >
        <Link
          href="/"
          className="group flex items-center gap-3"
        >
          <span
            aria-hidden
            className="grid size-8 place-items-center rounded-full border border-line-strong font-display text-sm italic transition-colors duration-300 group-hover:border-lime group-hover:text-lime"
          >
            b
          </span>
          <span className="font-display text-lg tracking-tight">
            {site.name}
            <span aria-hidden className="text-lime">.</span>
            <span className="sr-only">, home</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <li key={item.id} className="relative">
              <Link
                href={href(item.id)}
                className={`relative block px-4 py-2 text-sm transition-colors duration-300 ${
                  current === item.id ? "text-ivory" : "text-mute hover:text-ivory"
                }`}
                aria-current={current === item.id ? "location" : undefined}
              >
                {item.label}
                {current === item.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-4 -bottom-px h-px bg-lime"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 md:gap-6">
          <ThemeLamp />

          <a
            href={`mailto:${"benokwulu@gmail.com"}`}
            className="hidden rounded-full border border-line-strong px-4 py-2 text-sm transition-colors duration-300 hover:border-lime hover:text-lime md:inline-block"
          >
            Say hello
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="relative z-10 -mr-2 grid size-11 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="relative block h-3 w-6">
              <span
                className={`absolute left-0 h-px w-6 bg-ivory transition-transform duration-500 ease-[var(--ease-out-expo)] ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px bg-ivory transition-all duration-500 ease-[var(--ease-out-expo)] ${
                  open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 top-[var(--nav-h)] h-[calc(100dvh-var(--nav-h))] bg-ink md:hidden"
          >
            <div className="container-x flex h-full flex-col justify-between pb-10 pt-8">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={href(item.id)}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-2 font-display text-5xl tracking-tight"
                    >
                      <span className="font-mono text-xs text-mute">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="font-display text-lg italic text-mute"
              >
                &ldquo;{site.motto}&rdquo;
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
