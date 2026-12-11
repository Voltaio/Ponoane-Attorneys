import type { ReactNode } from "react";
import { TopZone } from "@/components/ui/TopZone";
import { RevealText } from "@/components/motion/RevealText";

/**
 * The typographic opening of an interior page: one line naming the page, its
 * heading set large, and whatever the page adds beneath.
 */
export function PageHero({
  ground = "ivory",
  eyebrow,
  title,
  measure = "17ch",
  children,
  className = "",
}: {
  ground?: "navy" | "ivory" | "stone";
  eyebrow: string;
  title: string;
  /** The widest the heading may run. */
  measure?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header data-ground={ground} className={`relative ${className}`}>
      <TopZone tone={ground === "navy" ? "dark" : "light"} />
      <div className="wrap mast">
        <p className="eyebrow">{eyebrow}</p>
        <RevealText as="h1" className="display display-xl mt-7" text={title} measure={measure} />
        {children}
      </div>
    </header>
  );
}
