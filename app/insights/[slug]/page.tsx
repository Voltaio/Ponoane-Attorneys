import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Fill } from "@/components/ui/Placeholder";
import { getInsight, insights } from "@/content/insights";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { confirmed } from "@/content/types";
import { absolute, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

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
  if (!article) notFound();
  const service = getService(article.serviceSlug);
  const date = confirmed(article.date);
  const { Body } = article;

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
      <article data-ground="ivory" data-top="light">
        <div className="wrap pb-[clamp(5rem,10vw,9rem)] pt-[calc(var(--header-h)+clamp(4rem,9vw,8rem))]">
          <div className="mx-auto max-w-[44rem]">
            <p className="label">
              <Link href="/insights" className="link">Insights</Link> · {article.topic} · <Fill value={article.date} />
            </p>
            <h1 className="display mt-8 text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.02] tracking-[-0.02em]">
              {article.title}
            </h1>
            <p className="standfirst mt-8">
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

      <section data-ground="stone" aria-label="Next steps">
        <div className="wrap flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="label">Related</p>
            {service ? (
              <p className="display display-md mt-3">
                <Link href={`/expertise/${service.slug}`}><span className="link">{service.name}</span></Link>
              </p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-6">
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
