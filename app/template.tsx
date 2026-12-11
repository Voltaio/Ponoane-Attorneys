"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

/**
 * Route transitions are enter-only: the new page fades in on arrival. There
 * is no exit animation, so navigation never feels slower than a normal site.
 * Opacity only, so the homepage's sticky stage is never affected.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </m.div>
  );
}
