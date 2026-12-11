import { pending } from "./types";

/**
 * Homepage copy, verbatim from the approved Design Package (section 6).
 * It is proposed copy and awaits the firm's review.
 */
export const home = {
  intro: {
    label: "Ponoane Attorneys, Notaries & Conveyancers · Bloemfontein",
    headline: "A considered approach to the law.",
    paragraph: pending("the firm's introduction, two or three sentences"),
    primary: { label: "Start a conversation", href: "/contact" },
    secondary: { label: "Our expertise", href: "/expertise" },
  },
  expertise: {
    label: "01 Expertise",
    headline: "Every matter is weighed before it is moved.",
  },
  firm: {
    label: "02 The firm",
    statement: "The work is in the detail.",
    paragraphs: [pending("firm background"), pending("the firm's approach to client relationships")],
    link: { label: "About the firm", href: "/about" },
  },
  people: {
    label: "03 Our people",
    link: { label: "Our people", href: "/our-people" },
  },
  insights: {
    label: "04 Insights",
    headline: "Plain answers to common questions.",
    link: { label: "All insights", href: "/insights" },
  },
  location: {
    label: "05 Bloemfontein",
    headline: "In Bloemfontein, for the Free State.",
  },
  closing: {
    headline: "Start with a conversation.",
    line: "Tell us briefly what you need and we will tell you how we can help.",
    button: { label: "Start a conversation", href: "/contact" },
    notice:
      "Sending an enquiry does not create an attorney and client relationship. Please do not send confidential documents through this website.",
  },
} as const;
