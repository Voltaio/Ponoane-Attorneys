"use client";

import * as m from "motion/react-m";
import { usePathname } from "next/navigation";

/** On every page change the beam draws once across the top of the window and lets go. */
export function RouteBeam() {
  const pathname = usePathname();
  return (
    <m.span
      key={pathname}
      aria-hidden="true"
      className="route-beam"
      initial={{ scaleX: 0, opacity: 1 }}
      animate={{ scaleX: 1, opacity: [1, 1, 0] }}
      transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], opacity: { duration: 1.4, times: [0, 0.75, 1] } }}
    />
  );
}
