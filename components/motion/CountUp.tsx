"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * A figure that counts up to its value the first time it is seen. The page is
 * sent with the final figure in place, so it is correct without scripts and
 * under reduced motion, and a screen reader is read the final figure only.
 */
export function CountUp({ value, suffix = "", count = true }: { value: number; suffix?: string; count?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduced = useReducedMotion();
  const final = `${value}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced || !count) return;
    const controls = animate(0, value, {
      duration: 1.7,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => {
      controls.stop();
      el.textContent = `${value}${suffix}`;
    };
  }, [inView, reduced, count, value, suffix]);

  return (
    <>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden="true">
        {final}
      </span>
    </>
  );
}
