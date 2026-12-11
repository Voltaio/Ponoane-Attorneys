import { site } from "./site";

/**
 * The firm's story, taken from its company profile (supplied on 11 December
 * 2026). No fact here is added to what the profile states. Its sentences have
 * been rewritten for clarity and the short titles are ours, so the firm
 * should read every line against the profile before the site is made public.
 * Statements that need particular care under the Legal Practice Council's
 * rules on advertising carry `confirm: true` and are listed in
 * content/awaiting.ts. Nothing on the page marks them.
 *
 * The registered name is the one the firm's representative confirmed,
 * "Ponoane Attorneys Inc.", not the "(Pty) Ltd" of the profile.
 */
export const firm = {
  origin: {
    heading: "The origin of the firm",
    body: `The firm was established in ${site.founded.month} ${site.founded.year} by ${site.founder}. It practises today as ${site.legalName}, a firm of attorneys, notaries and conveyancers.`,
  },

  place: {
    heading: "Where it practises",
    body: [
      `Its offices are in the ${site.contact.district} of ${site.city}, on the first floor of ${site.contact.building} at ${site.contact.street}.`,
      "Bloemfontein is the seat of the Supreme Court of Appeal. Practising there has brought the firm working relationships with law firms throughout South Africa, which instruct it as their correspondent in the city.",
    ],
  },

  work: {
    heading: "The nature of its work",
    body: "The practice is a broad one. It covers constitutional law and the Bill of Rights; civil litigation from the lower courts to the Supreme Court of Appeal; commercial, banking and insurance law; disciplinary proceedings; labour law; forensic investigation and legal compliance; environmental law and medico-legal rights; and property law, notarial practice and conveyancing.",
  },

  standing: {
    heading: "Trust and banking",
    body: "The firm keeps its trust and business banking accounts in strict compliance with the Legal Practice Act, and has not been in breach of any requirement of its professional governing body.",
    people:
      "Its full-time employees are all registered with the essential benefits that South African employment law prescribes.",
  },

  /** The profile words its vision as provisional: "(or any well construed vision)". The firm should confirm it. */
  vision: {
    label: "The firm's vision",
    statement: "Leaders in bringing hope to the most marginalised sector of South African society.",
    provisional: true,
  },

  /** The profile's heading: "Firm's mission statement (looking at sunrise)". */
  mission: {
    label: "The firm's mission",
    heading: "Looking at sunrise.",
    items: [
      {
        title: "Relationships that begin with education",
        body: "To build and sustain good and mutually rewarding attorney and client relationships with the people who come to the firm through its education efforts.",
      },
      {
        title: "Against marginalisation",
        body: "To stand for our clients, and to protect their rights against marginalisation and discrimination in any form and by any person.",
      },
      {
        title: "The gains of democracy",
        body: "To protect and defend, for our clients, the gains that South Africa's democratic processes have secured.",
      },
      {
        title: "For a lifetime",
        body: "To form attorney and client relationships that last, and to sustain them, to the best of our abilities, for the lifetime of our clients.",
      },
      {
        title: "For ordinary people",
        body: "To lead, in South Africa and beyond it, in bringing to ordinary people on the street the benefits that the elite enjoy.",
      },
      {
        title: "The Constitution as our tool",
        body: "To protect our clients' integrity, personalities, families and prosperity, with the Bill of Rights and the South African Constitution as our major tool.",
      },
    ],
  },

  /** The profile's heading: "Achievements of our firm (walking up the stairway)". */
  achievements: {
    label: "Achievements of the firm",
    heading: "Walking up the stairway.",
    items: [
      {
        title: "No outside funding",
        body: "The firm was founded, established and grown without financial support of any kind. Its efforts to secure funding at the outset did not succeed, and it was built without it.",
      },
      {
        title: "From one to more than eight",
        body: "From a one-man practice it has grown into a firm of more than eight full-time employees, each registered for the benefits that South African employment law prescribes.",
      },
      {
        title: "Self-sustaining",
        body: "Excluded financially and economically from South Africa's corporate environment, the firm has become self-sustaining without support from any sector.",
      },
      {
        title: "A trusted correspondent",
        body: "From its base at the seat of the Supreme Court of Appeal, the firm has built professional relationships with law firms across South Africa, which trust it as their correspondent.",
      },
      {
        title: "Corporate and municipal clients",
        body: "It has made inroads into the corporate sector and acts for a number of corporate clients, several Free State municipalities among them.",
      },
      {
        title: "More than seven candidate attorneys trained",
        body: "The firm has trained more than seven candidate attorneys. Some now direct firms of their own. Others were recruited into the corporate sector on the strength of that training.",
      },
      {
        title: "Conveyancing and notarial services",
        body: "It counts itself among the very few black-owned firms rendering conveyancing and notarial services in South Africa, and in the Free State and Bloemfontein in particular.",
        confirm: true,
      },
      {
        title: "Clients who return",
        body: "The firm is regularly consulted and instructed on difficult, demanding and voluminous work, and prides itself on service that keeps its clients coming back.",
      },
      {
        title: "Honesty, credibility, dedication",
        body: "It renders its service with absolute honesty, credibility and complete dedication.",
      },
    ],
  },

  /**
   * "We render our service with absolute honesty, credibility and complete
   * dedication." The three words are the profile's. The line under each is
   * another statement from the profile that shows it.
   */
  values: {
    label: "How the firm renders its service",
    items: [
      {
        title: "Absolute honesty",
        body: "In the advice the firm gives, and in its keeping of the money that clients entrust to it.",
      },
      {
        title: "Credibility",
        body: "Earned with clients who return, and with the law firms throughout the country that trust it as their correspondent.",
      },
      {
        title: "Complete dedication",
        body: "To each client, for as long as the relationship lasts. The firm's mission speaks of the lifetime of its clients.",
      },
    ],
  },

  /**
   * Clients named in the profile, as it names them. Shown only while
   * site.features.clientNames is on; otherwise the kinds of client are shown.
   */
  clients: {
    label: "Who the firm acts for",
    heading: "From the person on the street to the municipality.",
    intro: "The firm acts for individuals and families, trade unions, companies and the public sector. Its clients include the following.",
    /** Set under the list of names. */
    note: "Alongside its institutional clients, the firm acts for private individuals and families, and for law firms across South Africa as their correspondent in Bloemfontein.",
    named: [
      "Department of Human Settlement, Free State",
      "Department of Local Government and Housing",
      "Setsoto Local Municipality",
      "Maluti-A-Phofung Local Municipality",
      "Metsimaholo Local Municipality",
      "Phumelela Local Municipality",
      "Kopanong Local Municipality",
      "Fezile Dabi District Municipality",
      "Tokologo Local Municipality",
      "KwaZulu-Natal Athletics Association",
    ],
    kinds: [
      "Individuals and their families",
      "Trade unions",
      "Companies",
      "Free State municipalities",
      "Provincial government departments",
      "A sports association",
      "Law firms, as their Bloemfontein correspondent",
    ],
  },

  /**
   * Figures the profile states, set as plain text. "More than eight" and "more
   * than seven" are its words. The years of experience are as the profile
   * records them for litigation and for labour law; the firm should confirm
   * the figure is current.
   */
  figures: [
    { figure: String(site.founded.year), label: "Established", note: `${site.founded.month} ${site.founded.year}, in the ${site.contact.district} of ${site.city}.` },
    { figure: "25 years", label: "Experience", note: "Mr Ponoane's years in litigation and in labour law." },
    { figure: "8+", label: "Full-time employees", note: "More than eight today, from a one-man practice." },
    { figure: "7+", label: "Candidate attorneys trained", note: "More than seven. Some now direct their own firms." },
  ],
} as const;
