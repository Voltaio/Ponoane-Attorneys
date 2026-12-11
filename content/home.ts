import { site } from "./site";

/**
 * Homepage copy. The headline is the one in the approved Design Package. The
 * introduction and the firm's story are drawn from the company profile; the
 * section headings are proposed copy. All of it awaits the firm's review.
 */
export const home = {
  intro: {
    label: "Ponoane Attorneys, Notaries & Conveyancers · Bloemfontein",
    headline: "A considered approach to the law.",
    paragraph: `Established in ${site.city} in ${site.founded.month} ${site.founded.year} by ${site.founder}, the firm acts for individuals, trade unions, companies and municipalities, in forums from the CCMA to the Supreme Court of Appeal.`,
    primary: { label: "Start a conversation", href: "/contact" },
    secondary: { label: "Our expertise", href: "/expertise" },
  },
  figures: {
    label: `Since ${site.founded.month} ${site.founded.year}`,
    headline: "From a one-man practice to a firm.",
    line: "The firm was founded with no financial support of any form. It has sustained itself on its work ever since.",
    link: { label: "The firm's story", href: "/about" },
  },
  expertise: {
    label: "01 Expertise",
    headline: "From the Bill of Rights to the title deed.",
    line: "The firm's work runs from constitutional rights and the labour forums to the Deeds Office. Choose the field closest to what you need.",
  },
  firm: {
    label: "02 The firm",
    statement: "Absolute honesty, credibility and complete dedication.",
    paragraphs: [
      "That is how the firm describes the way it renders its service. It is regularly consulted and instructed on difficult, challenging and voluminous work, and its clients keep coming back.",
      "It practises where the Supreme Court of Appeal sits, and law firms across South Africa trust it as their correspondent there.",
    ],
    link: { label: "About the firm", href: "/about" },
  },
  people: {
    label: "03 Our people",
    link: { label: "Read his profile", href: "/our-people" },
  },
  vision: {
    label: "04 The firm's vision",
    link: { label: "The mission behind it", href: "/about#mission" },
  },
  insights: {
    label: "Insights",
    headline: "Plain answers to common questions.",
    link: { label: "All insights", href: "/insights" },
  },
  location: {
    label: "05 Bloemfontein",
    headline: "In the centre of Bloemfontein.",
    line: `The practice is in the ${site.contact.district}, on the first floor of ${site.contact.building}.`,
  },
  closing: {
    headline: "Start with a conversation.",
    line: "Tell us briefly what you need and we will tell you how we can help.",
    button: { label: "Start a conversation", href: "/contact" },
    notice:
      "Sending an enquiry does not create an attorney and client relationship. Please do not send confidential documents through this website.",
  },
} as const;
