/**
 * A fact the firm has not yet supplied or confirmed. Nothing about the firm
 * is ever invented to fill one, and none is shown on a page that is switched
 * on: the live pages are written from what is known, and what is missing is
 * kept in content/awaiting.ts. `npm run placeholders` lists them all, and
 * fails if one has found its way onto a live page.
 */
export type Pending = { readonly pending: true; readonly needed: string };
export type Fact<T = string> = T | Pending;

export const pending = (needed: string): Pending => ({ pending: true, needed });

export const isPending = (value: unknown): value is Pending =>
  typeof value === "object" && value !== null && (value as Pending).pending === true;

/** The text of a fact, or undefined while it is pending. For metadata and structured data. */
export const confirmed = <T,>(value: Fact<T>): T | undefined => (isPending(value) ? undefined : value);
