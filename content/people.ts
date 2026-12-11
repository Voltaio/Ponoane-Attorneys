import { pending, type Fact } from "./types";

export type CareerStep = { when: string; what: string; where?: string };
export type Experience = { field: string; years: number };

export type Person = {
  slug: string;
  name: string;
  /** How the person is referred to after the first mention. */
  shortName: string;
  role: Fact;
  /** The offices held, in the order the firm's name gives them. */
  offices: readonly string[];
  /** Two sentences, for the homepage. */
  summary: Fact;
  biography: Fact<readonly string[]>;
  qualifications: Fact<readonly string[]>;
  admissions: Fact<readonly string[]>;
  appearance: readonly string[];
  appointments: readonly string[];
  career: readonly CareerStep[];
  experience: readonly Experience[];
  practiceAreas: Fact<readonly string[]>;
  portrait: Fact<{ src: string; width: number; height: number; alt: string }>;
};

/**
 * Monise Jacob Ponoane, from the firm's company profile ("Our corporate
 * structure", "Profile of attorneys employed by the firm" and
 * "Specifications"). Every statement below is the profile's, put into the
 * third person and edited for grammar. Nothing has been added.
 *
 * Two things for the firm to confirm before the site is public: that the
 * years of experience are still current (they are given as the profile states
 * them), and the years in which the two degrees were awarded, if it wants
 * them shown.
 */
export const people: readonly Person[] = [
  {
    slug: "monise-ponoane",
    name: "Monise Jacob Ponoane",
    shortName: "Mr Ponoane",
    role: "Managing Director",
    offices: ["Attorney", "Notary Public", "Conveyancer"],
    summary:
      "Mr Ponoane was admitted as an attorney in 1999 and founded the firm in January 2003. He has right of appearance in the High Court, the Supreme Court of Appeal and the Constitutional Court, and in the Labour Court and Labour Appeal Court.",
    biography: [
      "Monise Jacob Ponoane is the firm's Managing Director, its senior partner and one of its directors. He is an admitted attorney, a conveyancer and a notary public, with experience of presiding and adjudicating in different forums.",
      "He read for both his BA and his LLB at the University of Durban-Westville, and began his articles of clerkship with Mtloli Mdledle & Partners in Durban in 1997. He was admitted as an attorney on 6 July 1999, as a conveyancer in September 2000 and as a notary public on 16 September 2004.",
      "He served as Legal Officer to the Food and Allied Workers Union, a large national trade union, and practised with J. Surju Attorneys in Durban before establishing this firm. He represents individual employees at the CCMA and in bargaining councils, and practises in the Labour Court and Labour Appeal Court.",
      "His practice takes in civil, commercial, labour and criminal litigation, notarial work and conveyancing, Road Accident Fund claims and the administration of estates. He currently has matters before the Labour Court and Labour Appeal Court, the High Court and the Supreme Court of Appeal, and acts in matters of municipal law.",
      "He has attended to the registration of properties at the Deeds Office in Bloemfontein under BNG projects of the Department of Human Settlement, for Mangaung (Botshabelo), Bloemfontein (Heidedal) and the Nala, Tswelopele and Metsimaholo local municipalities.",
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
      { field: "Labour law: the CCMA and the Labour Court", years: 25 },
      { field: "Labour contracts: drafting and interpretation", years: 25 },
      { field: "Litigation", years: 25 },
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
    portrait: pending(
      "portrait of Mr Ponoane from the firm. The company profile asks for a colour photograph, smiling. 4:5, at least 2000px on the long edge",
    ),
  },
];

export const otherPractitioners = pending(
  "the firm's other directors and staff, with their roles. The company profile says Mr Ponoane is one of the directors and that the firm has more than eight full-time employees, but it profiles only him",
);
