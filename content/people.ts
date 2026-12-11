import { pending, type Fact } from "./types";

export type Person = {
  slug: string;
  name: string;
  role: Fact;
  biography: Fact;
  qualifications: Fact<readonly string[]>;
  admissions: Fact<readonly string[]>;
  practiceAreas: Fact<readonly string[]>;
  portrait: Fact<{ src: string; width: number; height: number; alt: string }>;
};

/**
 * Only the name is confirmed. Monise Ponoane's role, biography, qualifications
 * and admissions must be verified by the firm before anything is published.
 */
export const people: readonly Person[] = [
  {
    slug: "monise-ponoane",
    name: "Monise Ponoane",
    role: pending("title and admissions, verified"),
    biography: pending("verified biography, 60 to 90 words"),
    qualifications: pending("verified qualifications, with institutions and years"),
    admissions: pending("verified admissions, for example attorney, notary, conveyancer, with dates"),
    practiceAreas: pending("the practice areas she leads"),
    portrait: pending("portrait to be supplied: 4:5, at least 2000px on the long edge, natural light"),
  },
];

export const otherPractitioners = pending("other practitioners and staff, if any, confirmed by the firm");
