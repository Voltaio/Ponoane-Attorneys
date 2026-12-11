import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Tone = "on-light" | "on-navy" | "on-champagne" | "on-stone" | "champagne" | "current";
type Variant = "solid" | "outline";

type Common = { tone?: Tone; variant?: Variant; children: ReactNode; className?: string };

/** A link styled as the site's button. Emphasis comes from inversion; the one champagne button is the call to begin, on navy. */
export function ButtonLink({
  tone = "on-light",
  variant = "solid",
  className = "",
  children,
  ...props
}: Common & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link className={`btn label ${className}`} data-tone={tone} data-variant={variant} {...props}>
      {children}
    </Link>
  );
}

export function Button({
  tone = "on-light",
  variant = "solid",
  className = "",
  children,
  ...props
}: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={`btn label ${className}`} data-tone={tone} data-variant={variant} {...props}>
      {children}
    </button>
  );
}

/** A text link with an arrow, for "read more" style navigation. Sentence case, never capitals. */
export function ArrowLink({
  children,
  className = "",
  arrow = "right",
  ...props
}: { children: ReactNode; className?: string; arrow?: "right" | "up" } & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link className={`link-label text-[0.90625rem] font-medium ${className}`} {...props}>
      <span className="link">{children}</span>
      <span className="arrow" aria-hidden="true">
        {arrow === "up" ? "\u2197" : "\u2192"}
      </span>
    </Link>
  );
}
