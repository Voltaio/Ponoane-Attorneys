import type { CSSProperties } from "react";

/**
 * A statement that is read by scrolling: each word comes up to full strength
 * in turn as the line crosses the window. The movement is a scroll-driven
 * animation in the stylesheet, so there is no script here. Without it, and
 * under reduced motion, the statement is simply set in full.
 */
export function Scrub({
  text,
  as: Tag = "p",
  className = "",
  id,
}: {
  text: string;
  as?: "p" | "h2" | "h3" | "blockquote";
  className?: string;
  id?: string;
}) {
  const words = text.split(" ");
  return (
    <Tag id={id} className={`scrub ${className}`} style={{ "--n": words.length } as CSSProperties}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="scrub-word" style={{ "--i": i } as CSSProperties}>
            {word}
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
