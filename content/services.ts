import { pending, type Fact } from "./types";

/**
 * The firm's practice areas, in the order of its company profile ("Nature of
 * our work"). The profile lists eight. The eighth, "Property law, notaries
 * and conveyancers", is given two pages here, because the firm's name carries
 * both offices and people look for a notary and for a conveyancer separately.
 *
 * Three kinds of copy sit on each page, and they are kept apart:
 *
 *   profile     What the company profile states about the area. These lines
 *               are the profile's, edited for grammar only.
 *   definition, steps, stages and the like
 *               Draft copy in general terms: how this kind of work ordinarily
 *               runs in South Africa. It describes the law, not the firm, and
 *               states no time limits, costs or outcomes.
 *   pending(...)
 *               Anything about the firm that the profile does not state. It
 *               shows as a marked placeholder until the firm supplies it.
 *
 * No statement here is legal advice.
 */

export type Question = { question: string; answer: Fact };

type ServiceBase = {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  oneLine: string;
  definition: string;
  /** What the company profile states about this area. */
  profile: readonly string[];
  whoFor?: readonly string[];
  needs?: Fact;
  questions: readonly Question[];
  meta: { title: string; description: string };
};

export type Step = { title: string; body: string };
export type LedgerEntry = { document: string; note: string };
export type Side = { heading: string; intro: string; items: readonly string[] };
export type Court = { name: string; note: string };
export type Route = { heading: string; body: string; scope?: Fact; link?: { label: string; href: string } };
export type Sector = { name: string; note: string };
export type Half = { name: string; body: string; scope: Fact };

export type Service =
  | (ServiceBase & { device: "ladder"; statement: string; courts: readonly Court[] })
  | (ServiceBase & {
      device: "bands";
      stages: readonly Step[];
      courts: readonly string[];
      matters: readonly string[];
      reported: Fact;
    })
  | (ServiceBase & { device: "routes"; routes: readonly Route[]; contracts: { heading: string; body: string } })
  | (ServiceBase & { device: "sectors"; sectors: readonly Sector[]; chair: string })
  | (ServiceBase & { device: "split"; employers: Side; employees: Side; timeLimits: Fact; forums: readonly string[] })
  | (ServiceBase & { device: "pair"; halves: readonly [Half, Half] })
  | (ServiceBase & {
      device: "timeline";
      steps: readonly Step[];
      duration: Fact;
      registrations: { heading: string; body: string; places: readonly string[] };
      estates: { heading: string; body: string; scope: Fact };
    })
  | (ServiceBase & { device: "ledger"; entries: readonly LedgerEntry[]; abroad: string });

export const services: readonly Service[] = [
  {
    slug: "constitutional-law",
    number: "01",
    name: "Constitutional law",
    shortName: "Constitutional",
    oneLine: "The Bill of Rights, and the protection of the rights it gives every person.",
    definition:
      "The Constitution is the highest law in South Africa, and its Bill of Rights sets out the rights every person holds. Constitutional work is the protection of those rights when they are limited or ignored.",
    profile: [
      "Constitutional law and Bill of Rights practitioners: the first field of work the firm's profile sets out.",
      "Mr Ponoane has right of appearance in the High Court, the Supreme Court of Appeal and the Constitutional Court.",
      "The firm's mission is to stand for and protect its clients' rights against any form of marginalisation and discrimination.",
    ],
    device: "ladder",
    statement: "The Bill of Rights and the Constitution are our major tool.",
    courts: [
      { name: "High Court", note: "Where a constitutional matter ordinarily begins." },
      { name: "Supreme Court of Appeal", note: "Hears appeals from the High Court. It sits in Bloemfontein, where the firm practises." },
      { name: "Constitutional Court", note: "The highest court in South Africa." },
    ],
    whoFor: [
      "People whose rights under the Bill of Rights have been limited or ignored",
      "People facing marginalisation or discrimination",
      "Clients protecting what South Africa's democratic processes have gained for them",
    ],
    questions: [],
    meta: {
      title: "Constitutional law and Bill of Rights attorneys, Bloemfontein",
      description:
        "Constitutional law and Bill of Rights work from a Bloemfontein firm whose director has right of appearance in the High Court, the Supreme Court of Appeal and the Constitutional Court.",
    },
  },
  {
    slug: "litigation",
    number: "02",
    name: "Civil litigation",
    shortName: "Litigation",
    oneLine: "Disputes taken through the courts, from the lower courts to the Supreme Court of Appeal.",
    definition:
      "Litigation is the process of resolving a dispute through the courts. Much of the work is done before anyone enters a courtroom, and many matters end by agreement.",
    profile: [
      "Civil litigation in the lower courts and the High Courts, and in the Supreme Court of Appeal, with some reportable cases.",
      "Litigation: 25 years' experience. Debt collection: 22 years' experience.",
      "Matters currently before the High Courts and the Supreme Court of Appeal.",
      "Law firms across South Africa trust the firm as their correspondent in Bloemfontein.",
    ],
    whoFor: [
      "Individuals and businesses owed money or facing a claim",
      "Parties to a contract that has gone wrong",
      "Anyone who has received a letter of demand or a summons and needs to know what it means",
      "Law firms elsewhere in South Africa that need a correspondent in Bloemfontein",
    ],
    courts: ["Lower courts", "High Courts", "Supreme Court of Appeal"],
    matters: [
      "Civil litigation",
      "Commercial litigation",
      "Criminal litigation",
      "Road Accident Fund claims",
      "Debt collection",
      "Municipal law",
    ],
    reported: pending("citations of the firm's reported cases, if it wishes to list them"),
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
        answer:
          "The lower courts, the High Courts and the Supreme Court of Appeal. Mr Ponoane also has right of appearance in the Constitutional Court, the Labour Court and the Labour Appeal Court.",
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
      title: "Civil litigation attorneys in Bloemfontein",
      description:
        "Civil, commercial and criminal litigation, Road Accident Fund claims and debt collection, from the lower courts to the Supreme Court of Appeal in Bloemfontein.",
    },
  },
  {
    slug: "commercial-banking-insurance",
    number: "03",
    name: "Commercial, banking & insurance law",
    shortName: "Commercial",
    oneLine: "Commercial, banking and insurance matters, through the ombud offices and the courts.",
    definition:
      "Commercial law governs the agreements and dealings of business. Banking and insurance law govern a client's dealings with a bank or an insurer, and what can be done when one of them gets it wrong.",
    profile: [
      "Commercial, banking and insurance law practitioners, through ombudsman offices and the courts.",
      "Drafting and interpretation of contracts: 23 years' experience.",
      "Commercial litigation is among the matters Mr Ponoane attends to.",
    ],
    device: "routes",
    routes: [
      {
        heading: "Through the ombud offices",
        body: "A complaint against a bank or an insurer can be put to an ombud's office before, or instead of, a court.",
        scope: pending("the ombud offices before which the firm acts, and the kinds of complaint it takes on"),
      },
      {
        heading: "Through the courts",
        body: "Where a matter cannot be resolved there, or does not belong there, it is taken to court.",
        link: { label: "Civil litigation", href: "/expertise/litigation" },
      },
    ],
    contracts: {
      heading: "Contracts, drafted and interpreted.",
      body: "The profile records 23 years' experience in the drafting and interpretation of contracts.",
    },
    whoFor: [
      "People in dispute with a bank or an insurer",
      "Businesses that need a contract drafted or interpreted",
      "Companies with a commercial dispute",
    ],
    questions: [],
    meta: {
      title: "Commercial, banking and insurance law attorneys, Bloemfontein",
      description:
        "Commercial, banking and insurance law in Bloemfontein, through the ombud offices and the courts, and the drafting and interpretation of contracts.",
    },
  },
  {
    slug: "disciplinary-proceedings",
    number: "04",
    name: "Disciplinary proceedings",
    shortName: "Disciplinary",
    oneLine: "Disciplinary proceedings for the union, corporate and government sectors.",
    definition:
      "A disciplinary hearing is how an employer decides whether an employee has committed misconduct, and what should follow. It has to be fair to stand.",
    profile: [
      "Disciplinary proceedings practitioners for the union, corporate and government sectors.",
      "Mr Ponoane chairs disciplinary hearings, and has experience of presiding and adjudicating in different forums.",
      "He formerly sat as a part-time Commissioner at the CCMA, the Public Health and Social Development Sectoral Bargaining Council and the Dispute Resolution Centre for the Free State and Northern Cape.",
    ],
    device: "sectors",
    chair: "Chaired by a practitioner who has presided and adjudicated in different forums.",
    sectors: [
      {
        name: "Unions",
        note: "Mr Ponoane was Legal Officer to the Food and Allied Workers Union, and the firm counts a trade union among its clients.",
      },
      { name: "Corporate", note: "The firm acts for a number of corporate clients." },
      {
        name: "Government",
        note: "Its clients include Free State municipalities and provincial government departments.",
      },
    ],
    questions: [],
    meta: {
      title: "Disciplinary hearings and proceedings, Bloemfontein",
      description:
        "Disciplinary proceedings for trade unions, companies and government, from a Bloemfontein attorney who chairs disciplinary hearings and has sat as a part-time CCMA commissioner.",
    },
  },
  {
    slug: "labour-law",
    number: "05",
    name: "Labour law",
    shortName: "Labour",
    oneLine: "Representation in the labour forums, from the CCMA to the Labour Appeal Court.",
    definition:
      "Labour law governs the relationship between employers and the people who work for them, from the contract at the start to the way it ends.",
    profile: [
      "Labour law practitioners in the labour forums, the CCMA and special labour fora among them, and in the Labour Court and Labour Appeal Court, with some reportable cases.",
      "The CCMA and the Labour Court: 25 years' experience. Drafting and interpreting labour contracts: 25 years' experience.",
      "Mr Ponoane has been an accredited Employee Assessor with the Department of Labour, under COIDA, since 2001.",
      "He was Legal Officer to the Food and Allied Workers Union, and represents individual employees at the CCMA and in bargaining councils.",
    ],
    forums: ["CCMA", "Bargaining councils", "Labour Court", "Labour Appeal Court"],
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
        "Labour law in Bloemfontein: representation at the CCMA, in bargaining councils, and in the Labour Court and Labour Appeal Court.",
    },
  },
  {
    slug: "forensic-compliance",
    number: "06",
    name: "Forensic investigation & legal compliance",
    shortName: "Forensic & compliance",
    oneLine: "Forensic investigations, and legal compliance.",
    definition:
      "A forensic investigation establishes what happened and gathers the evidence in a form that will stand in a hearing or a court. Compliance work makes sure an organisation does what the law requires of it.",
    profile: ["Forensic investigators and legal compliance practitioners: the sixth field of work the firm's profile sets out."],
    device: "pair",
    halves: [
      {
        name: "Forensic investigation",
        body: "Establishing the facts, and the evidence for them.",
        scope: pending("the kinds of forensic investigation the firm undertakes, and for whom"),
      },
      {
        name: "Legal compliance",
        body: "Meeting what the law requires, and showing that it has been met.",
        scope: pending("the areas of legal compliance on which the firm advises"),
      },
    ],
    questions: [],
    meta: {
      title: "Forensic investigation and legal compliance, Bloemfontein",
      description:
        "Forensic investigations and legal compliance work from Ponoane Attorneys, Notaries & Conveyancers in Bloemfontein.",
    },
  },
  {
    slug: "environmental-medico-legal",
    number: "07",
    name: "Environmental law & medico-legal rights",
    shortName: "Environmental & medico-legal",
    oneLine: "Environmental law, and medico-legal rights.",
    definition:
      "Environmental law governs how land, water and air may be used, and who answers when they are harmed. Medico-legal work lies where medicine and the law meet.",
    profile: ["Environmental law and medico-legal rights practitioners: the seventh field of work the firm's profile sets out."],
    device: "pair",
    halves: [
      {
        name: "Environmental law",
        body: "The law of land, water and air, and of harm done to them.",
        scope: pending("the environmental matters the firm takes on, and for whom"),
      },
      {
        name: "Medico-legal rights",
        body: "Where medicine and the law meet.",
        scope: pending("the medico-legal matters the firm takes on, in its own words"),
      },
    ],
    questions: [],
    meta: {
      title: "Environmental law and medico-legal rights, Bloemfontein",
      description:
        "Environmental law and medico-legal rights work from Ponoane Attorneys, Notaries & Conveyancers in Bloemfontein.",
    },
  },
  {
    slug: "conveyancing",
    number: "08",
    name: "Property law & conveyancing",
    shortName: "Conveyancing",
    oneLine: "The transfer and registration of property, and the administration of estates.",
    definition:
      "Conveyancing is the legal work that moves ownership of land or a home from one person to another and records it at the Deeds Office.",
    profile: [
      "Property law, notaries and conveyancers: one of the eight fields of work the firm's profile sets out.",
      "Mr Ponoane was admitted as a conveyancer in September 2000.",
      "Registration of property: 24 years' experience. Estates: 20 years' experience.",
    ],
    whoFor: [
      "Sellers appointing a conveyancer to attend to a transfer",
      "Buyers who want to understand what happens between signature and registration",
      "Owners registering or cancelling a mortgage bond",
      "Estate agents and developers who need a transfer handled carefully",
      "Municipalities and government departments registering property under housing projects",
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
    registrations: {
      heading: "Registered at the Deeds Office, Bloemfontein.",
      body: "Mr Ponoane has attended to the registration of properties at the Deeds Office in Bloemfontein under BNG projects of the Department of Human Settlement, for these places.",
      places: [
        "Mangaung (Botshabelo)",
        "Bloemfontein (Heidedal)",
        "Nala Local Municipality",
        "Tswelopele Local Municipality",
        "Metsimaholo Local Municipality",
      ],
    },
    estates: {
      heading: "The administration of estates.",
      body: "The profile lists the administration of estates among the matters Mr Ponoane attends to, and records 20 years' experience in estates.",
      scope: pending("what the firm does in the administration of estates, in its own words"),
    },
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
      title: "Conveyancers and property attorneys in Bloemfontein",
      description:
        "Property transfers, registrations at the Deeds Office in Bloemfontein and the administration of estates, from a conveyancer admitted in 2000.",
    },
  },
  {
    slug: "notarial-services",
    number: "09",
    name: "Notarial services",
    shortName: "Notarial",
    oneLine: "Documents the law requires a notary to draft or attest, and documents prepared for use abroad.",
    definition:
      "A notary is an attorney admitted to an additional office. Certain documents are valid, or can be registered, only if a notary has drawn or attested them.",
    profile: [
      "Property law, notaries and conveyancers: one of the eight fields of work the firm's profile sets out.",
      "Mr Ponoane was admitted as a notary public on 16 September 2004.",
      "Notary public: 20 years' experience.",
    ],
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
        "Notarial work in Bloemfontein from a notary public admitted in 2004: the documents the law requires a notary to draw or attest.",
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
