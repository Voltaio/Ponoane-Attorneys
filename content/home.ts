import { site } from "./site";

/**
 * Homepage copy. The headline and the order of the page follow the reference
 * the firm's brief names (11 December 2026). Every statement about the firm
 * is drawn from its company profile; where the reference said more than the
 * profile does, the profile's facts are used.
 */
export const home = {
  intro: {
    eyebrow: `${site.city} · Established ${site.founded.month} ${site.founded.year}`,
    headline: "Law requires more than answers. It requires perspective.",
    /** The same headline, one sentence to a line. */
    headlineLines: ["Law requires more than answers.", "It requires perspective."],
    /** The registered name, with what the firm is. */
    legalName: `${site.legalName} · ${site.descriptor}`,
    paragraph: `Founded by ${site.founder} in ${site.founded.month} ${site.founded.year}, the firm practises in ${site.city}, the seat of the Supreme Court of Appeal. Its work runs from the Bill of Rights to the title deed: constitutional law and civil litigation, labour and commercial law, conveyancing and notarial practice.`,
    primary: { label: "Discover the firm", href: "/about" },
    secondary: { label: "Start a conversation", href: "/contact" },
  },
  about: {
    eyebrow: "About the firm",
    headline: "An independent firm, built where the Supreme Court of Appeal sits.",
    note: `${site.legalName} Established ${site.founded.month} ${site.founded.year}.`,
    paragraphs: [
      `${site.founder} established the firm in ${site.founded.month} ${site.founded.year} as a one-man practice in the ${site.contact.district} of ${site.city}. It was founded without financial backing of any kind, and has sustained itself ever since.`,
      "Today it is a practice of more than eight full-time staff. It acts for individuals and families, trade unions, companies, municipalities and provincial government departments, and for law firms across South Africa that rely on it as their correspondent in Bloemfontein.",
    ],
    links: [
      { label: "The firm's story", href: "/about" },
      { label: "Practice areas", href: "/services" },
      { label: "Our people", href: "/our-people" },
    ],
  },
  practice: {
    eyebrow: "Practice areas",
    headline: "Eight disciplines of legal practice.",
    line: "From the Bill of Rights to the title deed. Each practice area sets out what the work involves, whom it serves and how the firm can assist.",
    link: { label: "All practice areas", href: "/services" },
  },
  leadership: {
    eyebrow: "Leadership",
    link: { label: "Read his profile", href: "/our-people" },
  },
  record: {
    eyebrow: "Track record",
    headline: "Built on independence and discipline.",
    line: "More than two decades of growth without outside funding, of candidate attorneys trained, and of clients who return.",
    link: { label: "The full record", href: "/about#record" },
  },
  clients: {
    eyebrow: "Clientele",
    headline: "From the person on the street to the municipality.",
    link: { label: "Who the firm acts for", href: "/about#clients" },
  },
  closing: {
    eyebrow: "Contact",
    headline: "Start a conversation.",
    line: "Tell us briefly what you need, and we will tell you how we can help.",
    button: { label: "Start a Conversation", href: "/contact" },
    notice:
      "Sending an enquiry does not create an attorney and client relationship. Please do not send confidential documents through this website.",
  },
  insights: {
    label: "Insights",
    headline: "Plain answers to common questions.",
    link: { label: "All insights", href: "/insights" },
  },
} as const;
