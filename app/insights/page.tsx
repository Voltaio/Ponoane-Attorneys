import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { DraftNote, Fill } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { insights } from "@/content/insights";
import { site } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Insights on South African property, notarial and labour law",
  description:
    "Plain answers to the questions clients ask about property transfers, notarial documents, disputes and employment in South Africa.",
  path: "/insights",
  absoluteTitle: true,
});

/** Insights, on ivory. A dated index like a journal's contents page, with no thumbnails. */
export default function InsightsPage() {
  // The section is switched off in content/site.ts until there are approved articles.
  if (!site.features.insights) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Insights", path: "/insights" }])} />
      <PageHero eyebrow="Insights" title="Plain answers to common questions." measure="12ch" />
      <section data-ground="ivory" className="pb-[clamp(5rem,11vw,10rem)]" aria-label="Articles">
        <div className="wrap">
          <ol className="rows">
            {insights.map((article, i) => (
              <Reveal as="li" key={article.slug} delay={i * 70}>
                <Link href={`/insights/${article.slug}`} className="grid gap-3 py-9 md:grid-cols-[minmax(0,0.7fr)_minmax(0,2fr)] md:items-baseline md:gap-8">
                  <span className="small text-quiet">
                    {article.topic}
                    <span className="mt-1 block">
                      <Fill value={article.date} />
                    </span>
                  </span>
                  <span>
                    <span className="display display-md block max-w-[24ch]">
                      <span className="link">{article.title}</span>
                    </span>
                    <span className="mt-4 block max-w-[52ch]">
                      <Fill value={article.standfirst} />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
          <div className="small mt-10">
            <DraftNote>Proposed titles. Articles are written with and approved by the firm</DraftNote>
          </div>
        </div>
      </section>
      <ClosingCall />
    </>
  );
}
