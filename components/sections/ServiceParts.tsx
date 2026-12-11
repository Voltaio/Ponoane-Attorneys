import Link from "next/link";
import { services, type Service } from "@/content/services";
import { insights } from "@/content/insights";
import { ArrowLink } from "@/components/ui/Button";
import { DraftNote, Fill } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

/** Who the service is for, and what the firm will need. Shared content, placed differently by each page. */
export function WhoFor({ service, ground }: { service: Service; ground: "ivory" | "stone" | "navy" }) {
  return (
    <section data-ground={ground} className="section" aria-labelledby="who-for">
      <div className="wrap grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-20">
        <Reveal>
          <p className="label">Who it is for</p>
          <h2 id="who-for" className="display display-md mt-6 max-w-[16ch]">
            People we do this work for
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <ul>
            {service.whoFor.map((line) => (
              <li key={line} className="border-t border-current/25 py-5 text-lg last:border-b">
                {line}
              </li>
            ))}
          </ul>
          <h3 className="label mt-14">What we will need from you</h3>
          <p className="mt-4 max-w-[52ch]">
            <Fill value={service.needs} block />
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** Questions clients ask. The questions are proposed; every answer is the firm's to give. */
export function Questions({ service, ground }: { service: Service; ground: "ivory" | "stone" | "navy" }) {
  return (
    <section data-ground={ground} className="section" aria-labelledby="questions">
      <div className="wrap">
        <Reveal>
          <p className="label">Questions clients ask</p>
          <h2 id="questions" className="display display-lg mt-6 max-w-[16ch]">
            Asked often, answered plainly.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-16 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-20">
          <dl className="max-w-[58rem]">
            {service.questions.map((q) => (
              <Reveal key={q.question} className="grid gap-4 border-t border-current/25 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-12">
                <dt className="display display-sm">{q.question}</dt>
                <dd>
                  <Fill value={q.answer} block />
                </dd>
              </Reveal>
            ))}
          </dl>
          <Further service={service} />
        </div>
        <div className="mt-10">
          <DraftNote>Draft copy and proposed questions, for the firm&rsquo;s review. Nothing on this page is legal advice</DraftNote>
        </div>
      </div>
    </section>
  );
}

/** Where to go next from a service page: the related article, then the other areas. It stays in view beside the questions on wide screens. */
function Further({ service }: { service: Service }) {
  const article = insights.find((i) => i.serviceSlug === service.slug);
  const others = services.filter((s) => s.slug !== service.slug);
  return (
    <aside aria-label="Further reading">
      <Reveal className="lg:sticky lg:top-28" delay={0.1}>
        {article ? (
          <div className="border-t border-current pt-5">
            <p className="label">Further reading</p>
            <p className="display display-sm mt-4">
              <Link href={`/insights/${article.slug}`}>
                <span className="link">{article.title}</span>
              </Link>
            </p>
          </div>
        ) : null}
        <div className={`border-t border-current pt-5 ${article ? "mt-12" : ""}`}>
          <p className="label">Other areas</p>
          <ul className="mt-2">
            {others.map((other) => (
              <li key={other.slug}>
                <ArrowLink href={`/expertise/${other.slug}`}>{other.name}</ArrowLink>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </aside>
  );
}

export function ServiceJsonLd({ service }: { service: Service }) {
  return (
    <JsonLd
      data={breadcrumbJsonLd([
        { name: "Expertise", path: "/expertise" },
        { name: service.name, path: `/expertise/${service.slug}` },
      ])}
    />
  );
}
