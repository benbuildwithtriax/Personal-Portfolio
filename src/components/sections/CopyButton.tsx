"use client";

import { useState } from "react";

export function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${value}`;
        }
      }}
      className="rounded-full border border-line-strong px-3 py-1.5 font-mono text-[11px] text-ivory-2 transition-colors hover:border-lime hover:text-lime"
    >
      <span aria-live="polite">{copied ? "Copied ✓" : "Copy"}</span>
      <span className="sr-only"> {value}</span>
    </button>
  );
}
