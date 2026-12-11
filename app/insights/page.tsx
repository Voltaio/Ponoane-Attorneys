import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { DraftNote, Fill } from "@/components/ui/Placeholder";
import { Rule, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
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
      <PageHero ground="ivory" label="Insights">
        <RevealText as="h1" className="display display-xl mt-8 max-w-[12ch]" text="Plain answers to common questions." />
      </PageHero>
      <section data-ground="ivory" className="pb-[clamp(5rem,11vw,10rem)]" aria-label="Articles">
        <div className="wrap">
          <div className="flex items-baseline justify-between border-b border-navy pb-4">
            <p className="label">Contents</p>
            <p className="label">{String(insights.length).padStart(2, "0")} articles</p>
          </div>
          <Stagger as="ol">
            {insights.map((article, i) => (
              <StaggerItem as="li" key={article.slug} className="relative">
                <Rule edge="bottom" />
                <Link
                  href={`/insights/${article.slug}`}
                  className="group grid gap-3 py-9 md:grid-cols-[4rem_minmax(0,0.7fr)_minmax(0,2fr)_2rem] md:items-baseline md:gap-8"
                >
                  <span className="label">{String(i + 1).padStart(2, "0")}</span>
                  <span className="label">
                    {article.topic}
                    <span className="mt-2 block">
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
                  <span className="hidden justify-self-end text-xl transition-transform duration-[400ms] ease-[var(--ease-settle)] group-hover:translate-x-1.5 md:block" aria-hidden="true">
                    &rarr;
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10">
            <DraftNote>Proposed titles. Articles are written with and approved by the firm</DraftNote>
          </div>
        </div>
      </section>
      <ClosingCall />
    </>
  );
}
