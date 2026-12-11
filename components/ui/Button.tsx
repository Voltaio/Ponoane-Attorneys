import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Tone = "on-light" | "on-navy" | "on-champagne" | "on-stone" | "current";
type Variant = "solid" | "outline";

type Common = { tone?: Tone; variant?: Variant; children: ReactNode; className?: string };

/** A link styled as the site's button. Emphasis comes from inversion; there is no accent colour. */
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

/** A mono text link with an arrow, for "read more" style navigation. */
export function ArrowLink({
  children,
  className = "",
  ...props
}: { children: ReactNode; className?: string } & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link className={`label link-label ${className}`} {...props}>
      <span className="link">{children}</span>
      <span className="arrow" aria-hidden="true">
        &rarr;
      </span>
    </Link>
  );
}
