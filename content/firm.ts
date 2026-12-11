import { site } from "./site";

/**
 * The firm's story, taken from its company profile (supplied on 11 December
 * 2026). Nothing here is added to what the profile states. Its sentences have
 * been edited for grammar and length only, and the short titles are ours, so
 * the firm should read every line against the profile before the site is made
 * public. Three statements need particular care under the Legal Practice
 * Council's rules on advertising and are marked "For the firm to confirm".
 */
export const firm = {
  origin: {
    heading: "The origin of the firm",
    body: `${site.founder} established the firm in ${site.founded.month} ${site.founded.year}, under the name ${site.legalName}, Notaries and Conveyancers.`,
  },

  place: {
    heading: "Where it practises",
    body: [
      `The practice is in the ${site.contact.district} of ${site.city}, on the first floor of ${site.contact.building} at ${site.contact.street}.`,
      "Bloemfontein is where the Supreme Court of Appeal sits. Being based there, the firm has built professional relations with many law firms across South Africa, which trust it as their correspondent.",
    ],
  },

  work: {
    heading: "The nature of its work",
    body: "The firm conducts a variety of legal work for its clients: constitutional law and the Bill of Rights; civil litigation from the lower courts to the Supreme Court of Appeal; commercial, banking and insurance law; disciplinary proceedings; labour law; forensic investigation and legal compliance; environmental law and medico-legal rights; and property law, notarial work and conveyancing.",
  },

  standing: {
    heading: "Bankers and trust matters",
    body: "The firm complies strictly with the Legal Practice Act in respect of its trust and business banking accounts, and has not been in breach of any requirement of its professional governing body.",
    people:
      "Its full-time employees are all registered with the essential benefits that South African employment law prescribes.",
  },

  /** The profile words its vision as provisional: "(or any well construed vision)". */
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
        body: "To develop and sustain good and profitable attorney and client relationships with the individuals who come to the firm through its education efforts.",
      },
      {
        title: "Against marginalisation",
        body: "To stand for and protect our clients' rights against any form of marginalisation and discrimination by any person.",
      },
      {
        title: "The gains of democracy",
        body: "To protect and defend, for our clients, the gains attained by the democratic processes in South Africa.",
      },
      {
        title: "For a lifetime",
        body: "To develop lifetime attorney and client relationships and to sustain them, to the best of our abilities, for the lifetime of our clients.",
      },
      {
        title: "For ordinary people",
        body: "To be the leader in South African society, and beyond the country, in bringing the benefits enjoyed by the elite to ordinary people on the street.",
      },
      {
        title: "The Constitution as our tool",
        body: "To protect our clients' integrity, personalities, families and prosperity, using the Universal Bill of Rights and the South African Constitution as our major tool.",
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
        body: "The firm was founded, established and grown with no financial support of any form. Every effort to secure funding to establish it was unsuccessful.",
      },
      {
        title: "From one to more than eight",
        body: "It has grown from a one-man practice into a firm with more than eight full-time employees, all registered with the essential benefits the law prescribes.",
      },
      {
        title: "Self-sustaining",
        body: "Excluded financially and economically from the corporate environment in South Africa, the firm has become self-sustaining without support from any sector.",
      },
      {
        title: "A trusted correspondent",
        body: "Based where the Supreme Court of Appeal sits, it has built professional relations with many law firms, serving as their trusted correspondent throughout the country.",
      },
      {
        title: "Corporate and municipal clients",
        body: "It has made inroads into the corporate sector and acts for a number of corporate clients, among them several Free State municipalities.",
      },
      {
        title: "More than seven candidate attorneys trained",
        body: "It has trained more than seven candidate attorneys. Some now direct their own firms. Others were recruited by the corporate sector on the strength of their training.",
      },
      {
        title: "Conveyancing and notarial services",
        body: "It counts itself among the very few black-owned firms that render conveyancing and notarial services in South Africa, and particularly in the Free State and the city of Bloemfontein.",
        confirm: true,
      },
      {
        title: "Clients who return",
        body: "It is regularly consulted and instructed on difficult, challenging and voluminous work, and prides itself on service that keeps its clients coming back.",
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
        body: "The firm complies strictly with the Legal Practice Act in respect of its trust and business accounts.",
      },
      {
        title: "Credibility",
        body: "Law firms throughout the country trust it as their correspondent, and its clients keep coming back.",
      },
      {
        title: "Complete dedication",
        body: "It sets out to sustain each relationship, to the best of its abilities, for the lifetime of the client.",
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
    intro:
      "The profile names individuals, trade unions, companies and government among the firm's clients, and records these as some of them.",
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
   * Figures the profile states. "More than eight" and "more than seven" are its
   * words. The years of experience are as the profile records them for labour
   * law and for litigation; the firm should confirm the figure is current.
   */
  figures: [
    { value: site.founded.year, suffix: "", label: "Established", note: `${site.founded.month} ${site.founded.year}, in Bloemfontein`, count: false },
    { value: 25, suffix: "", label: "Years' experience", note: "In litigation and in labour law, as the firm's profile records", count: true },
    { value: 8, suffix: "+", label: "Full-time employees", note: "More than eight, from a one-man practice", count: true },
    { value: 7, suffix: "+", label: "Candidate attorneys trained", note: "More than seven. Some now direct their own firms", count: true },
  ],
} as const;
