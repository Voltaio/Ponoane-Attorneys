import type { ReactNode } from "react";
import { isPending, type Fact } from "@/content/types";
import { copyIsDraft } from "@/content/site";

/**
 * A visible marker for anything the firm has not yet supplied. It always
 * reads "[PLACEHOLDER: what is needed]" so it can never pass for a fact.
 *
 * It is used only by the Insights pages, which are switched off. No page a
 * visitor can reach shows one, and none may: the firm's representative asked
 * on 11 December 2026 that the site carry no visible placeholders.
 */
export function Placeholder({ children, block = false }: { children: ReactNode; block?: boolean }) {
  return (
    <span className={block ? "placeholder placeholder-block" : "placeholder"} data-placeholder>
      [PLACEHOLDER: {children}]
    </span>
  );
}

/** Renders a fact, or its placeholder while it is pending. */
export function Fill({ value, block = false }: { value: Fact<string>; block?: boolean }) {
  return isPending(value) ? <Placeholder block={block}>{value.needed}</Placeholder> : <>{value}</>;
}

/** Marks proposed copy as awaiting the firm's review. Disappears once copy is approved. */
export function DraftNote({ children = "Draft copy for the firm's review" }: { children?: ReactNode }) {
  if (!copyIsDraft) return null;
  return <p className="small draft-note text-quiet">{children}</p>;
}
