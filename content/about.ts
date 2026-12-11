import { pending } from "./types";

/** About the Firm. Draft structure and proposed headings; the firm's own story is pending. */
export const about = {
  label: "About the firm",
  statement: "A law firm is judged by the care it takes when nobody is watching.",
  sections: [
    {
      margin: "Background",
      heading: "Where the firm comes from",
      body: [pending("firm history: when and why the firm was founded, in the firm's own words")],
    },
    {
      margin: "Philosophy",
      heading: "How we think about the work",
      body: [pending("the firm's professional philosophy and values, in the firm's own words")],
    },
    {
      margin: "Clients",
      heading: "What clients can expect",
      body: [pending("the firm's approach to client relationships: communication, fees and who handles the matter")],
    },
    {
      margin: "Bloemfontein",
      heading: "Rooted in the Free State",
      body: [pending("the firm's connection to Bloemfontein and the communities it serves")],
    },
  ],
  principles: {
    label: "How we work",
    items: [
      {
        title: "Weigh first",
        body: "Before any step is taken we set out where you stand, what the options are and what each is likely to involve.",
      },
      {
        title: "Say it plainly",
        body: "Advice is given in language you can act on. If something is uncertain, we say so.",
      },
      {
        title: "Mind the detail",
        body: "A date, a description of a property or a single clause can decide a matter. That is where our attention goes.",
      },
    ],
  },
  meta: {
    title: "About the firm",
    description:
      "Ponoane Attorneys, Notaries & Conveyancers is a law firm in Bloemfontein, Free State. How the firm works and what clients can expect.",
  },
} as const;
