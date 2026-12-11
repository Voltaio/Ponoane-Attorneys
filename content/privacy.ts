import { pending, type Fact } from "./types";

/**
 * Privacy policy. The statements about what this website collects describe the
 * site as built and are accurate. Everything about the firm's own practices is
 * pending until the firm supplies it. The whole policy must be reviewed by the
 * firm before launch.
 */
export const privacy: {
  updated: Fact;
  sections: readonly { id: string; heading: string; body: readonly Fact[] }[];
} = {
  updated: pending("date the firm approved this policy"),
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      body: [
        "This website is operated by Ponoane Attorneys, Notaries & Conveyancers, a law firm in Bloemfontein, Free State, South Africa. The firm is the responsible party for personal information collected through this website.",
        pending("the firm's registered name, address and contact details"),
      ],
    },
    {
      id: "what-we-collect",
      heading: "What this website collects",
      body: [
        "When you send an enquiry through the contact form we receive what you type into it: your name, your email address, your telephone number if you choose to give it, the area of law your enquiry concerns and your message.",
        "The website does not set tracking cookies and does not use analytics or advertising services.",
        "Please do not send confidential documents, identity numbers or details of your matter that you would not put in an ordinary email. We will ask for those securely if we act for you.",
      ],
    },
    {
      id: "why",
      heading: "Why we collect it and what we do with it",
      body: [
        "We use your enquiry to reply to you and to decide whether we are able to help. Sending an enquiry does not create an attorney and client relationship.",
        "Your enquiry is delivered to the firm by email. It is not stored on this website.",
        pending("how long the firm keeps enquiries that do not become matters, and how they are disposed of"),
      ],
    },
    {
      id: "sharing",
      heading: "Who we share it with",
      body: [pending("the service providers that handle enquiry email and website hosting, once they are chosen")],
    },
    {
      id: "your-rights",
      heading: "Your rights under POPIA",
      body: [
        "The Protection of Personal Information Act gives you the right to ask what personal information we hold about you, to ask us to correct or delete it, and to object to how it is used. You may also lodge a complaint with the Information Regulator.",
        pending("how to make a request, and the firm's response times"),
      ],
    },
    {
      id: "information-officer",
      heading: "Our Information Officer",
      body: [pending("name and contact details of the firm's Information Officer")],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      body: ["If this policy changes, the new version will be published on this page with the date it took effect."],
    },
  ],
};
