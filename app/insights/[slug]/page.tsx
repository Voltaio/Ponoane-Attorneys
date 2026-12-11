import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Fill } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { ReadingBeam } from "@/components/motion/ReadingBeam";
import { getInsight, insights } from "@/content/insights";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { confirmed } from "@/content/types";
import { absolute, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { TopZone } from "@/components/ui/TopZone";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => insights.map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description:
      confirmed(article.standfirst) ?? `${article.title} An article from ${site.shortName} on ${article.topic.toLowerCase()}.`,
    path: `/insights/${article.slug}`,
    type: "article",
  });
}

/** An Insight article: title only, a 66-character reading column, a quiet closing band. */
export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const article = getInsight(slug);
  // The section is switched off in content/site.ts until there are approved articles.
  if (!article || !site.features.insights) notFound();
  const service = getService(article.serviceSlug);
  const date = confirmed(article.date);
  const { Body } = article;
  const next = insights[(insights.indexOf(article) + 1) % insights.length];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ])}
      />
      {date ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            datePublished: date,
            mainEntityOfPage: absolute(`/insights/${article.slug}`),
            publisher: { "@type": "Organization", name: site.name },
          }}
        />
      ) : null}
      <ReadingBeam>
        <article data-ground="ivory" className="relative">
          <TopZone tone="light" />
          <div className="wrap pb-[clamp(5rem,10vw,9rem)] pt-[calc(var(--header-h)+clamp(4rem,9vw,8rem))]">
            <div className="mx-auto max-w-[44rem]">
              <p className="small text-quiet">
                <Link href="/insights" className="link">Insights</Link> · {article.topic} · <Fill value={article.date} />
              </p>
              <h1 className="display mt-8 text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.02] tracking-[-0.02em]">
                {article.title}
              </h1>
              <p className="lead mt-8">
                <Fill value={article.standfirst} block />
              </p>
              <hr className="rule mt-12" />
              <div className="prose mt-12 max-w-[66ch]">
                <Body />
              </div>
              <p className="text-quiet mt-16 border-t border-navy/25 pt-6 text-sm">
                This article is general information and not legal advice. Speak to an attorney about your own
                circumstances.
              </p>
            </div>
          </div>
        </article>
      </ReadingBeam>

      <section data-ground="stone" aria-label="Next steps">
        <div className="wrap grid gap-10 py-16 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)_auto] md:items-start md:gap-16">
          {service ? (
            <Reveal>
              <p className="eyebrow">Related area</p>
              <p className="display display-md mt-3">
                <Link href={`/services/${service.slug}`}>
                  <span className="link">{service.name}</span>
                </Link>
              </p>
            </Reveal>
          ) : null}
          {next && next.slug !== article.slug ? (
            <Reveal delay={80}>
              <p className="eyebrow">Next article</p>
              <p className="display display-md mt-3 max-w-[24ch]">
                <Link href={`/insights/${next.slug}`}>
                  <span className="link">{next.title}</span>
                </Link>
              </p>
            </Reveal>
          ) : null}
          <div className="flex flex-wrap items-center gap-6 md:justify-self-end">
            <ArrowLink href="/insights">All insights</ArrowLink>
            <ButtonLink href="/contact" tone="on-stone">
              Start a conversation
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
