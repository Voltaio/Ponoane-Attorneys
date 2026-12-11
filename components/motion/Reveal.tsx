import type { CSSProperties, ReactNode } from "react";

/**
 * The site's entrances. They are plain markup: an element carries
 * `data-reveal`, the stylesheet holds it back, and RevealObserver marks it
 * `data-seen` the first time it enters the window. Without JavaScript, or
 * under reduced motion, everything is simply there.
 */
type Tag = "div" | "li" | "section" | "article" | "p" | "figure" | "dl" | "ul" | "ol" | "aside" | "header";

/** Content rises a few pixels and fades in, once, when it enters the window. */
export function Reveal({
  children,
  delay = 0,
  className,
  as: As = "div",
  id,
}: {
  children: ReactNode;
  /** Milliseconds to wait after entering. Use steps of 70 to stagger siblings. */
  delay?: number;
  className?: string;
  as?: Tag;
  id?: string;
}) {
  return (
    <As id={id} className={className} data-reveal="rise" style={delay ? ({ "--d": `${delay}ms` } as CSSProperties) : undefined}>
      {children}
    </As>
  );
}

/** A hairline that draws itself from the left when it enters the window. */
export function Rule({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`block h-px w-full bg-[var(--hairline)] ${className}`} data-reveal="rule" />;
}
