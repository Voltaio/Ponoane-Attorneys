import type { ReactNode } from "react";
import { TopZone } from "@/components/ui/TopZone";

/**
 * The typographic hero used by interior pages. Each page chooses its ground
 * and passes its own composition as children, so no two pages share a skeleton.
 */
export function PageHero({
  ground,
  label,
  children,
  className = "",
  ghost,
}: {
  ground: "navy" | "ivory" | "stone";
  label: string;
  children: ReactNode;
  className?: string;
  /** A numeral or short word set very large behind the composition, for depth. */
  ghost?: string;
}) {
  return (
    <header data-ground={ground} className={`scene-clip relative ${className}`}>
      <TopZone tone={ground === "navy" ? "dark" : "light"} />
      {ghost ? (
        <span className="ghost right-[-0.04em] top-[calc(var(--header-h)+0.12em)]" aria-hidden="true">
          {ghost}
        </span>
      ) : null}
      <div className="scene-depth wrap pb-[clamp(4rem,9vw,8rem)] pt-[calc(var(--header-h)+clamp(4rem,10vw,9rem))]">
        <p className="label">{label}</p>
        {children}
      </div>
    </header>
  );
}
