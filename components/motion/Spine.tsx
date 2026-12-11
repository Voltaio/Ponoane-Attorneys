"use client";

import * as m from "motion/react-m";
import { useReducedMotion, useScroll } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * The spine of a timeline. A faint hairline runs the full height; a solid one
 * fills it from the top as the reader scrolls through the steps, so the line
 * always shows how far along the process they have read. Under reduced motion
 * only the full hairline is drawn.
 */
export function Spine({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 72%", "end 58%"] });
  return (
    <div ref={ref} className={`relative ${className}`}>
      <span className="spine-track" aria-hidden="true" />
      {reduced ? null : <m.span className="spine-fill" aria-hidden="true" style={{ scaleY: scrollYProgress }} />}
      {children}
    </div>
  );
}
