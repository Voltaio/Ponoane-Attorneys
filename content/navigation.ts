import { site } from "./site";

/**
 * Navigation labels and the primary call to action. The five destinations and
 * the wording of the call to action follow the reference the firm's brief
 * names (11 December 2026). Insights joins the list only while the section is
 * switched on in content/site.ts.
 */
const allNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our People", href: "/our-people" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const primaryNav = allNav.filter((item) => item.href !== "/insights" || site.features.insights);

export const primaryCta = { label: "Start a Conversation", href: "/contact" } as const;

export const footerLegal = [{ label: "Privacy policy and POPIA notice", href: "/privacy-policy" }] as const;

/** Whether a navigation item is the page being read. Home matches only itself. */
export const isCurrent = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
