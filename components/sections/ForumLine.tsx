import type { CSSProperties } from "react";

export type Forum = { name: string; note?: string };

/**
 * Courts or forums in the order a matter can climb them. On a wide screen
 * each stands one step higher than the one before it; on a small screen they
 * read down a single rule.
 */
export function ForumLine({
  items,
  size = "md",
  rise = true,
  flow = "across",
  className = "",
  label,
}: {
  items: readonly Forum[];
  size?: "md" | "lg";
  rise?: boolean;
  /** "down" keeps the single rule at every width, for a narrow column. */
  flow?: "across" | "down";
  className?: string;
  /** Read to screen readers as the name of the list. */
  label: string;
}) {
  const name =
    size === "lg"
      ? "display block text-[clamp(1.875rem,3.4vw,3.25rem)] leading-[1.02]"
      : "display block text-[clamp(1.375rem,2vw,1.875rem)] leading-[1.08]";
  return (
    <ol
      aria-label={label}
      className={`forum-line ${className}`}
      data-rise={rise}
      data-flow={flow}
      style={{ "--n": items.length, "--rise": size === "lg" ? "4.5rem" : "2.25rem" } as CSSProperties}
    >
      {items.map((item, i) => (
        <li key={item.name} style={{ "--i": i } as CSSProperties}>
          <span className="label mb-3 block opacity-80">{String(i + 1).padStart(2, "0")}</span>
          <span className={name}>{item.name}</span>
          {item.note ? <span className="mt-3 block max-w-[30ch] text-[0.9375rem] leading-snug">{item.note}</span> : null}
        </li>
      ))}
    </ol>
  );
}
