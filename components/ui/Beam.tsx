"use client";

import * as m from "motion/react-m";

/**
 * The beam: the site's signature. A hairline with a small pivot mark, taken
 * from the beam of the scales. It arrives tilted by about one degree and
 * settles level.
 */
export function Beam({
  className = "",
  pivot = "centre",
  draw = false,
}: {
  className?: string;
  pivot?: "centre" | "start";
  /** Draw outward from the pivot instead of settling from a tilt. */
  draw?: boolean;
}) {
  return (
    <m.span
      className={`beam ${className}`}
      data-pivot={pivot === "start" ? "start" : undefined}
      aria-hidden="true"
      initial={draw ? { scaleX: 0, opacity: 0 } : { rotate: -1, opacity: 0 }}
      whileInView={draw ? { scaleX: 1, opacity: 1 } : { rotate: 0, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: draw ? 1.1 : 1.4, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
