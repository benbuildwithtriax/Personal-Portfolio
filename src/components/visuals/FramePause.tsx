"use client";

import { useRef, useState } from "react";

import { PlayToggle } from "@/components/ui/PlayToggle";

/** Pauses the self-scrolling page in the browser frame around it. */
export function FramePause() {
  const [playing, setPlaying] = useState(true);
  const root = useRef<HTMLSpanElement>(null);
  return (
    <span ref={root} className="ml-2 shrink-0 motion-reduce:hidden">
      <PlayToggle
        playing={playing}
        label="the scrolling page"
        onToggle={() => {
          root.current?.closest("[data-frame]")?.toggleAttribute("data-paused", playing);
          setPlaying(!playing);
        }}
      />
    </span>
  );
}
