/**
 * A fact the firm has not yet supplied or confirmed. It is rendered as a
 * visible [PLACEHOLDER: ...] marker and is listed by `npm run placeholders`.
 * Nothing about the firm is ever invented to fill one.
 */
export type Pending = { readonly pending: true; readonly needed: string };
export type Fact<T = string> = T | Pending;

export const pending = (needed: string): Pending => ({ pending: true, needed });

export const isPending = (value: unknown): value is Pending =>
  typeof value === "object" && value !== null && (value as Pending).pending === true;

/** The text of a fact, or undefined while it is pending. For metadata and structured data. */
export const confirmed = <T,>(value: Fact<T>): T | undefined => (isPending(value) ? undefined : value);
