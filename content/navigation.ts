/** Navigation labels and the primary call to action, as decided by the firm's brief. */
export const primaryNav = [
  { label: "About", href: "/about" },
  { label: "Expertise", href: "/expertise" },
  { label: "Our People", href: "/our-people" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const primaryCta = { label: "Start a conversation", href: "/contact" } as const;

export const footerLegal = [{ label: "Privacy policy and POPIA notice", href: "/privacy-policy" }] as const;
