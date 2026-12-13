export type CareerStep = { when: string; what: string; where?: string };
export type Experience = { field: string; years: number };

export type Person = {
  slug: string;
  name: string;
  /** How the person is referred to after the first mention. */
  shortName: string;
  role: string;
  /** The offices held, in the order the firm's name gives them. */
  offices: readonly string[];
  /** Two sentences, for the homepage. */
  summary: string;
  biography: readonly string[];
  qualifications: readonly string[];
  admissions: readonly string[];
  appearance: readonly string[];
  appointments: readonly string[];
  career: readonly CareerStep[];
  experience: readonly Experience[];
  practiceAreas: readonly string[];
  /** The admissions and the founding, in order: the five dates the profile gives. */
  timeline: readonly { when: string; title: string; note: string }[];
};

/**
 * Monise Jacob Ponoane, from the firm's company profile ("Our corporate
 * structure", "Profile of attorneys employed by the firm" and
 * "Specifications"). Every fact below is the profile's, put into the third
 * person. Nothing has been added to it.
 *
 * Mr Ponoane has 27 years of professional experience (confirmed by the firm
 * on 13 December 2026). The fields in which the profile gave his longest
 * experience now read 27; the other figures by field are as it states them.
 *
 * There is no photograph of Mr Ponoane on this site and no position for one.
 * That is his wish (relayed by the firm's representative on 11 December
 * 2026). He is presented through this copy alone. Do not add a portrait.
 */
export const people: readonly Person[] = [
  {
    slug: "monise-ponoane",
    name: "Monise Jacob Ponoane",
    shortName: "Mr Ponoane",
    role: "Managing Director",
    offices: ["Attorney", "Notary Public", "Conveyancer"],
    summary:
      "Mr Ponoane was admitted as an attorney in 1999 and founded the firm in January 2003. He holds right of appearance in the High Court, the Supreme Court of Appeal and the Constitutional Court, and in the Labour Court and the Labour Appeal Court.",
    biography: [
      "Monise Jacob Ponoane is the founder, Managing Director and senior partner of Ponoane Attorneys Inc. An admitted attorney, conveyancer and notary public, he also has experience of presiding and adjudicating in different forums. With 27 years of professional experience, he brings to the practice extensive legal knowledge and a perspective formed over long practice.",
      "He read for his BA and his LLB at the University of Durban-Westville, and began his articles of clerkship with Mtloli Mdledle & Partners in Durban in 1997. He was admitted as an attorney on 6 July 1999, as a conveyancer in September 2000 and as a notary public on 16 September 2004.",
      "Before establishing the firm he served as Legal Officer to the Food and Allied Workers Union, a large national trade union, and practised with J. Surju Attorneys in Durban. That grounding in labour law continues in his practice: he represents individual employees at the CCMA and in bargaining councils, and appears in the Labour Court and the Labour Appeal Court.",
      "His practice takes in civil, commercial, labour and criminal litigation, notarial work and conveyancing, Road Accident Fund claims, the administration of estates and matters of municipal law. He currently has matters before the Labour Court and the Labour Appeal Court, the High Court and the Supreme Court of Appeal.",
    ],
    qualifications: ["BA, University of Durban-Westville", "LLB, University of Durban-Westville"],
    admissions: ["Attorney, 6 July 1999", "Conveyancer, September 2000", "Notary Public, 16 September 2004"],
    appearance: [
      "High Court",
      "Supreme Court of Appeal",
      "Constitutional Court",
      "Labour Court",
      "Labour Appeal Court",
    ],
    appointments: [
      "Accredited Employee Assessor, Office of the Compensation Commissioner, Department of Labour, since 2001",
      "Chairman of disciplinary hearings",
      "Formerly part-time Commissioner at the CCMA, the Public Health and Social Development Sectoral Bargaining Council and the Dispute Resolution Centre for the Free State and Northern Cape",
    ],
    career: [
      { when: "1997", what: "Begins articles of clerkship", where: "Mtloli Mdledle & Partners, Durban" },
      { when: "6 July 1999", what: "Admitted as an attorney" },
      { when: "September 2000", what: "Admitted as a conveyancer" },
      { when: "2001", what: "Accredited as an Employee Assessor", where: "Office of the Compensation Commissioner, Department of Labour" },
      { when: "Before 2003", what: "Legal Officer", where: "Food and Allied Workers Union" },
      { when: "Before 2003", what: "In practice", where: "J. Surju Attorneys, Durban" },
      { when: "January 2003", what: "Establishes Ponoane Attorneys", where: "Bloemfontein" },
      { when: "16 September 2004", what: "Admitted as a notary public" },
    ],
    experience: [
      { field: "Labour law: the CCMA and the Labour Court", years: 27 },
      { field: "Labour contracts: drafting and interpretation", years: 27 },
      { field: "Litigation", years: 27 },
      { field: "Conveyancing: registration of property", years: 24 },
      { field: "Contracts: drafting and interpretation", years: 23 },
      { field: "Debt collection", years: 22 },
      { field: "Estates", years: 20 },
      { field: "Notary public", years: 20 },
    ],
    practiceAreas: [
      "Civil, commercial and criminal litigation",
      "Labour law and disciplinary hearings",
      "Property law and conveyancing",
      "Notarial work",
      "Road Accident Fund claims",
      "Administration of estates",
      "Municipal law",
    ],
    timeline: [
      { when: "1997", title: "Articles of clerkship", note: "Begun with Mtloli Mdledle & Partners in Durban." },
      { when: "6 July 1999", title: "Admitted as an attorney", note: "After a BA and an LLB at the University of Durban-Westville." },
      { when: "September 2000", title: "Admitted as a conveyancer", note: "The qualification required to transfer and register property." },
      { when: "January 2003", title: "Founds the firm", note: "As a one-man practice in Bloemfontein, with no outside funding." },
      { when: "16 September 2004", title: "Admitted as a notary public", note: "The third office in the firm's name." },
    ],
  },
];
