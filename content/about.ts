import { site } from "./site";

/**
 * About the Firm. The story itself is in content/firm.ts, taken from the
 * company profile. What is here is the page's own framing: the opening line,
 * the section headings and the search description.
 */
export const about = {
  eyebrow: "About the firm",
  statement: "It began in January 2003 as a one-man practice.",
  standfirst: `${site.legalName} was built without financial backing of any kind. This is an account of what has been built: the firm, its purpose and the people it serves.`,
  story: { eyebrow: "The origin of the firm", headline: "An independent firm, built where the Supreme Court of Appeal sits." },
  vision: { eyebrow: "Vision and mission" },
  record: {
    eyebrow: "Track record",
    headline: "Built on independence and discipline.",
    line: "The firm describes its progress as walking up the stairway. These are the steps it counts.",
  },
  values: { eyebrow: "Our values", headline: "Absolute honesty, credibility and complete dedication." },
  clients: { eyebrow: "Clientele" },
  meta: {
    title: "About the firm",
    description: `${site.legalName} was established in Bloemfontein in January 2003 by Monise Jacob Ponoane. The firm's origin, vision, mission, record and clients.`,
  },
} as const;
