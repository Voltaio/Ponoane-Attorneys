import type { ComponentType } from "react";
import { pending, type Fact } from "../types";
import PropertyTransfer from "./how-long-does-a-property-transfer-take.mdx";
import NotaryOrCommissioner from "./notary-or-commissioner-of-oaths.mdx";
import AfterDismissal from "./first-days-after-a-dismissal.mdx";

export type Insight = {
  slug: string;
  title: string;
  standfirst: Fact;
  /** ISO date of publication, once the article is approved. */
  date: Fact;
  topic: string;
  serviceSlug: string;
  Body: ComponentType;
};

/**
 * Three proposed first articles. The titles are suggestions. Each body is an
 * outline with marked placeholders: the firm writes or approves every article
 * before it is published, because an article is a statement about the law.
 *
 * To add an article: write the .mdx file in this folder, import it above and
 * add an entry here.
 */
export const insights: readonly Insight[] = [
  {
    slug: "how-long-does-a-property-transfer-take",
    title: "How long does a property transfer take?",
    standfirst: pending("standfirst, two lines, written with and approved by the firm"),
    date: pending("publication date"),
    topic: "Conveyancing",
    serviceSlug: "property-notaries-conveyancing",
    Body: PropertyTransfer,
  },
  {
    slug: "notary-or-commissioner-of-oaths",
    title: "When do you need a notary and not a commissioner of oaths?",
    standfirst: pending("standfirst, two lines, written with and approved by the firm"),
    date: pending("publication date"),
    topic: "Notarial services",
    serviceSlug: "property-notaries-conveyancing",
    Body: NotaryOrCommissioner,
  },
  {
    slug: "first-days-after-a-dismissal",
    title: "What to do in the first days after a dismissal",
    standfirst: pending("standfirst, two lines, written with and approved by the firm"),
    date: pending("publication date"),
    topic: "Labour law",
    serviceSlug: "labour-employment-law",
    Body: AfterDismissal,
  },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);
