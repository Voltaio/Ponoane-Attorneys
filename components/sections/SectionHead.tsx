import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";

/**
 * How a section opens: one line naming it, its heading in the display face,
 * and, when there is one, a short introduction set beside the heading.
 */
export function SectionHead({
  eyebrow,
  title,
  id,
  children,
  even = false,
  size = "lg",
  measure = "20ch",
}: {
  eyebrow: string;
  title: string;
  /** Goes on the heading, for aria-labelledby on the section. */
  id?: string;
  children?: ReactNode;
  /** Give the heading and the introduction nearly equal columns. */
  even?: boolean;
  size?: "lg" | "md";
  /** The widest the heading may run. */
  measure?: string;
}) {
  return (
    <div className="head" data-even={even ? "true" : undefined}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <RevealText id={id} className={`display display-${size} mt-6`} text={title} measure={measure} />
      </div>
      {children ? (
        <Reveal delay={140} className="max-w-[52ch]">
          {children}
        </Reveal>
      ) : null}
    </div>
  );
}
