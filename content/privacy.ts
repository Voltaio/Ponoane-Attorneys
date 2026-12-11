import { site } from "./site";

/**
 * Privacy policy and POPIA notice.
 *
 * What it states. The statements about what this website collects describe
 * the site as built, and are accurate. The statements about the law say what
 * the Protection of Personal Information Act provides. The notice makes no
 * promise about the firm's internal practices that the firm has not given:
 * where a detail is unknown (the name of the Information Officer, a retention
 * period, the service providers) the notice is worded without it. Those
 * details are listed in content/awaiting.ts.
 *
 * The firm must read and approve the whole notice before the site is public.
 */
export const privacy: {
  sections: readonly { id: string; heading: string; body: readonly string[] }[];
  /** The closing section, which the page sets with the firm's contact details. */
  contact: { id: string; heading: string; body: string };
} = {
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      body: [
        `This website is operated by ${site.legalName}, a firm of attorneys, notaries and conveyancers at ${site.contact.streetAddress}, ${site.city}, ${site.contact.postalCode}. In this notice “the firm”, “we” and “us” mean ${site.legalName}`,
        "The firm is the responsible party, in the language of the Protection of Personal Information Act 4 of 2013 (POPIA), for personal information sent to it through this website.",
      ],
    },
    {
      id: "what-we-collect",
      heading: "What this website collects",
      body: [
        "When you send an enquiry through the contact form we receive what you type into it: your name, your email address, your telephone number if you choose to give it, the area of law your enquiry concerns and your message.",
        "The website sets no tracking cookies and uses no analytics or advertising services.",
        "Please do not send confidential documents, identity numbers or details of your matter that you would not put in an ordinary email. If we act for you, we will ask for those securely.",
      ],
    },
    {
      id: "why",
      heading: "Why we collect it and what we do with it",
      body: [
        "We use your enquiry to reply to you and to decide whether we are able to help. Sending an enquiry does not create an attorney and client relationship. That begins only once we have agreed to act for you.",
        "Your enquiry is delivered to the firm by email. It is not stored on this website.",
        "POPIA requires that personal information is kept no longer than is needed for the purpose for which it was collected, unless the law requires that it be kept for longer. Enquiries are kept on that basis.",
      ],
    },
    {
      id: "sharing",
      heading: "Who sees it",
      body: [
        "Your enquiry is read by the people at the firm who deal with enquiries. Like any website and any email, this site and the firm's mailbox run on systems provided by service providers, which handle information only in order to provide those services.",
        "Beyond that, an enquiry is disclosed only where the law requires it.",
      ],
    },
    {
      id: "your-rights",
      heading: "Your rights under POPIA",
      body: [
        "POPIA gives you the right to ask whether we hold personal information about you and to see it, to ask us to correct or delete it, and to object to the way it is used.",
        "If you are not satisfied with how a request has been handled, you may lodge a complaint with the Information Regulator of South Africa.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this notice",
      body: ["If this notice changes, the new version will be published on this page."],
    },
  ],
  contact: {
    id: "contact",
    heading: "Questions and requests",
    body: "To exercise any of these rights, or to ask a question about this notice, write to the firm for the attention of its Information Officer.",
  },
};
