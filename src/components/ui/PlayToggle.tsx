"use client";

/** A small play/pause control for anything on the page that moves by itself. */
export function PlayToggle({
  playing,
  onToggle,
  label,
  className = "",
}: {
  playing: boolean;
  onToggle: () => void;
  /** What moves, e.g. "the request path". */
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`${playing ? "Pause" : "Play"} ${label}`}
      className={`inline-flex min-h-8 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-2 transition-colors hover:text-lime ${className}`}
    >
      <svg aria-hidden viewBox="0 0 10 10" className="size-2.5 fill-current">
        {playing ? <path d="M1.5 1h2.4v8H1.5zM6.1 1h2.4v8H6.1z" /> : <path d="M2 .8 9 5 2 9.2z" />}
      </svg>
      {playing ? "Pause" : "Play"}
    </button>
  );
}
