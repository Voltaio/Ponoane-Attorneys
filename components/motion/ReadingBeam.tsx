"use client";

import * as m from "motion/react-m";
import { useScroll } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Reading progress for an article: the beam along the top edge of the window,
 * drawn by the reader's own scrolling and never by a timer. It moves only as
 * the page moves, so it is left on under reduced motion.
 */
export function ReadingBeam({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref}>
      <m.span className="reading-beam" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
      {children}
    </div>
  );
}
