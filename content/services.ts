import { pending, type Fact } from "./types";

/**
 * The four confirmed practice areas.
 *
 * The one-line descriptions are verbatim from the approved Design Package.
 * Everything else on the service pages is draft copy written in general terms
 * for the firm to review. It describes how these services ordinarily work in
 * South Africa and does not state time limits, costs or outcomes: those are
 * pending until the firm confirms them. No statement here is legal advice.
 */

export type Question = { question: string; answer: Fact };

type ServiceBase = {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  oneLine: string;
  definition: string;
  whoFor: readonly string[];
  needs: Fact;
  questions: readonly Question[];
  meta: { title: string; description: string };
};

export type Step = { title: string; body: string };
export type LedgerEntry = { document: string; note: string };
export type Side = { heading: string; intro: string; items: readonly string[] };

export type Service =
  | (ServiceBase & { device: "timeline"; steps: readonly Step[]; duration: Fact })
  | (ServiceBase & { device: "ledger"; entries: readonly LedgerEntry[]; abroad: string })
  | (ServiceBase & { device: "bands"; stages: readonly Step[] })
  | (ServiceBase & { device: "split"; employers: Side; employees: Side; timeLimits: Fact });

export const services: readonly Service[] = [
  {
    slug: "conveyancing",
    number: "01",
    name: "Conveyancing",
    shortName: "Conveyancing",
    oneLine: "The transfer of property from seller to buyer, and the registration of bonds.",
    definition:
      "Conveyancing is the legal work that moves ownership of land or a home from one person to another and records it at the Deeds Office.",
    whoFor: [
      "Sellers appointing a conveyancer to attend to a transfer",
      "Buyers who want to understand what happens between signature and registration",
      "Owners registering or cancelling a mortgage bond",
      "Estate agents and developers who need a transfer handled carefully",
    ],
    device: "timeline",
    steps: [
      {
        title: "Instruction",
        body: "The signed agreement of sale reaches the conveyancer, who opens the matter and writes to both parties to explain what happens next.",
      },
      {
        title: "Documents and identity",
        body: "Buyer and seller provide identity and other documents the law requires before a transfer can proceed.",
      },
      {
        title: "Bonds and guarantees",
        body: "If the property is bonded, cancellation figures are requested. If the buyer is borrowing, the bank's attorneys prepare the new bond and guarantees are issued for the purchase price.",
      },
      {
        title: "Signature",
        body: "Both parties sign the transfer documents with the conveyancer, who explains each one.",
      },
      {
        title: "Clearances",
        body: "Transfer duty is attended to with the revenue service, and the municipality and any levy body confirm that amounts owing on the property are settled.",
      },
      {
        title: "Lodgement",
        body: "The documents are lodged at the Deeds Office, where they are examined.",
      },
      {
        title: "Registration",
        body: "On registration the buyer becomes the owner, the purchase price is paid across and final accounts are sent to both parties.",
      },
    ],
    duration: pending("how long a typical transfer takes at this firm, confirmed by the firm"),
    needs: pending("what the firm needs from a seller and from a buyer, to be confirmed by the firm"),
    questions: [
      {
        question: "Who chooses the conveyancer?",
        answer: pending("answer in the firm's words"),
      },
      {
        question: "How long will my transfer take?",
        answer: pending("answer in the firm's words, including what commonly causes delay"),
      },
      {
        question: "What will it cost, and when do I pay?",
        answer: pending("answer in the firm's words. No fees are stated on this site until the firm confirms them"),
      },
      {
        question: "When do I get the keys?",
        answer: pending("answer in the firm's words"),
      },
    ],
    meta: {
      title: "Conveyancing attorneys in Bloemfontein",
      description:
        "Property transfers and bond registrations in Bloemfontein and the Free State, explained step by step in plain language.",
    },
  },
  {
    slug: "notarial-services",
    number: "02",
    name: "Notarial services",
    shortName: "Notarial",
    oneLine: "Documents the law requires a notary to draft or attest, and documents prepared for use abroad.",
    definition:
      "A notary is an attorney admitted to an additional office. Certain documents are valid, or can be registered, only if a notary has drawn or attested them.",
    whoFor: [
      "Couples who want an antenuptial contract in place before they marry",
      "Owners and neighbours recording a servitude or a long lease",
      "Businesses giving or taking security over movable assets",
      "Anyone who needs South African documents accepted in another country",
    ],
    device: "ledger",
    entries: [
      {
        document: "Antenuptial contracts",
        note: "The contract a couple signs before marriage to choose how their property will be owned.",
      },
      {
        document: "Servitudes",
        note: "A registered right over another person's land, such as a right of way.",
      },
      {
        document: "Notarial leases",
        note: "Long leases that are registered against the title of the property.",
      },
      {
        document: "Notarial bonds",
        note: "Security registered over movable property, such as equipment or stock.",
      },
      {
        document: "Authentication for use abroad",
        note: "Preparing documents so that they are recognised outside South Africa, including by apostille.",
      },
      {
        document: "Notarial certification",
        note: "Copies and signatures certified by a notary where an institution asks for it.",
      },
    ],
    abroad:
      "Requirements for documents going abroad differ from country to country. Tell us where the document is going and we will tell you what that country asks for.",
    needs: pending("what the firm needs from a client for each kind of notarial document"),
    questions: [
      {
        question: "What is the difference between a notary and a commissioner of oaths?",
        answer: pending("answer in the firm's words"),
      },
      {
        question: "How late can we sign an antenuptial contract?",
        answer: pending("answer in the firm's words"),
      },
      {
        question: "Do I need an apostille or full authentication?",
        answer: pending("answer in the firm's words"),
      },
    ],
    meta: {
      title: "Notary public in Bloemfontein",
      description:
        "Antenuptial contracts, servitudes, notarial bonds and leases, and documents authenticated for use abroad, from a notary in Bloemfontein.",
    },
  },
  {
    slug: "litigation",
    number: "03",
    name: "Litigation",
    shortName: "Litigation",
    oneLine: "Representation when a dispute has to be resolved, in court or outside it.",
    definition:
      "Litigation is the process of resolving a dispute through the courts. Much of the work is done before anyone enters a courtroom, and many matters end by agreement.",
    whoFor: [
      "Individuals and businesses owed money or facing a claim",
      "Parties to a contract that has gone wrong",
      "Anyone who has received a letter of demand or a summons and needs to know what it means",
    ],
    device: "bands",
    stages: [
      {
        title: "Assessment",
        body: "We hear what happened, read the documents and tell you plainly where you stand before any step is taken.",
      },
      {
        title: "Demand and discussion",
        body: "Most disputes begin with a letter. Many are resolved here, by correspondence or a meeting, without issuing proceedings.",
      },
      {
        title: "Pleadings",
        body: "If the matter proceeds, each side sets out its case in writing: a summons or application, and the answer to it.",
      },
      {
        title: "Preparation",
        body: "Documents are exchanged, witnesses are consulted and the evidence is put in order. Settlement remains possible throughout.",
      },
      {
        title: "Hearing",
        body: "The matter is argued before the court, or resolved by agreement that is made an order.",
      },
      {
        title: "Judgment and after",
        body: "The court decides. Where an order must be carried out, the steps to enforce it follow.",
      },
    ],
    needs: pending("what the firm needs at a first consultation on a dispute"),
    questions: [
      {
        question: "Which courts does the firm appear in?",
        answer: pending("the courts and forums the firm appears in, confirmed by the firm"),
      },
      {
        question: "I have been served with a summons. What should I do first?",
        answer: pending("answer in the firm's words, including any time limit the firm wishes to state"),
      },
      {
        question: "How are fees charged in a dispute?",
        answer: pending("answer in the firm's words"),
      },
    ],
    meta: {
      title: "Litigation and dispute resolution, Bloemfontein",
      description:
        "Representation in disputes in Bloemfontein and the Free State, with a clear account of each stage from first letter to judgment.",
    },
  },
  {
    slug: "labour-law",
    number: "04",
    name: "Labour law",
    shortName: "Labour",
    oneLine: "Advice and representation for employers and employees.",
    definition:
      "Labour law governs the relationship between employers and the people who work for them, from the contract at the start to the way it ends.",
    whoFor: [
      "Employers who want to act fairly and lawfully",
      "Employees who believe they have been treated unfairly",
      "Either side preparing for conciliation or arbitration",
    ],
    device: "split",
    employers: {
      heading: "For employers",
      intro: "Getting the process right the first time is less costly than defending it afterwards.",
      items: [
        "Employment contracts and workplace policies",
        "Disciplinary enquiries and how to chair them fairly",
        "Poor performance, incapacity and operational requirements",
        "Representation at conciliation and arbitration",
      ],
    },
    employees: {
      heading: "For employees",
      intro: "If something at work has gone wrong, the first step is to understand what the law allows and how quickly you must act.",
      items: [
        "Dismissal you believe was unfair",
        "Unfair treatment short of dismissal",
        "Discrimination in the workplace",
        "Referring a dispute and being represented",
      ],
    },
    timeLimits: pending(
      "the time limits for referring disputes, confirmed by the firm. Referral periods are short and are counted from the date of the event",
    ),
    needs: pending("what the firm needs at a first consultation on a labour matter"),
    questions: [
      {
        question: "How soon must I act after a dismissal?",
        answer: pending("answer in the firm's words, with the confirmed time limit"),
      },
      {
        question: "Can an attorney represent me at the CCMA?",
        answer: pending("answer in the firm's words"),
      },
      {
        question: "Does the firm act for both employers and employees?",
        answer: pending("answer in the firm's words, including how conflicts of interest are handled"),
      },
    ],
    meta: {
      title: "Labour law attorneys in Bloemfontein",
      description:
        "Labour law advice and representation for employers and employees in Bloemfontein and the Free State.",
    },
  },
];

export const additionalServices = pending("any services beyond these four, confirmed by the firm");

export const getService = (slug: string) => services.find((s) => s.slug === slug);
