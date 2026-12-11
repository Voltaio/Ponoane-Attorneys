import type { CSSProperties } from "react";

/**
 * A headline that rises into place word by word from behind its own baseline.
 * The sentence is split once, in a pure function, so the server and the
 * browser produce the same markup. Screen readers get the whole sentence; the
 * split copy is hidden from them.
 */
export function RevealText({
  text,
  as: As = "h2",
  className,
  id,
  delay = 0,
  measure,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  id?: string;
  /** Milliseconds to wait after entering. */
  delay?: number;
  /** The widest the line may run, as a CSS length. */
  measure?: string;
}) {
  const words = text.split(" ");
  return (
    <As
      id={id}
      className={className}
      data-reveal="words"
      style={{ ...(delay ? { "--d": `${delay}ms` } : null), ...(measure ? { maxWidth: measure } : null) } as CSSProperties}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="reveal-word">
            <span className="reveal-word-inner" style={{ "--i": i } as CSSProperties}>
              {word}
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </As>
  );
}
