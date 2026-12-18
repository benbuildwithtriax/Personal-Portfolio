import { createElement, type JSX } from "react";

type Props = {
  text: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  /** Words to render in the accent style (exact match, punctuation included). */
  accent?: string[];
  accentClassName?: string;
  id?: string;
};

/** Heading whose words rise from a mask when it scrolls into view. */
export function SplitText({
  text,
  as = "h2",
  className,
  accent = [],
  accentClassName = "italic text-lime",
  id,
}: Props) {
  const words = text.split(" ");
  return createElement(
    as,
    { className, "data-split": "", id },
    words.map((word, i) => (
      <span key={i}>
        <span className="word">
          <span
            style={{ "--w": i } as React.CSSProperties}
            className={accent.includes(word) ? accentClassName : undefined}
          >
            {word}
          </span>
        </span>
        {i < words.length - 1 ? " " : null}
      </span>
    )),
  );
}
