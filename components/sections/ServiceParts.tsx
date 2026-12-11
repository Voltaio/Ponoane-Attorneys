import Link from "next/link";
import { services, type Service } from "@/content/services";
import { insights } from "@/content/insights";
import { site } from "@/content/site";
import { ArrowLink } from "@/components/ui/Button";
import { DraftNote, Fill } from "@/components/ui/Placeholder";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

type Ground = "ivory" | "stone" | "navy";

/**
 * What the firm's company profile states about this area. These lines are the
 * firm's own account, so they are set apart from the general explanation
 * around them.
 */
export function ProfileFacts({ service, ground }: { service: Service; ground: Ground }) {
  return (
    <section data-ground={ground} className="section" aria-labelledby="profile-facts">
      <div className="wrap grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-20">
        <Reveal className="md:sticky md:top-28 md:self-start">
          <p className="label">The firm&rsquo;s record</p>
          <h2 id="profile-facts" className="display display-md mt-6 max-w-[14ch]">
            From the firm&rsquo;s company profile
          </h2>
        </Reveal>
        <Stagger as="ul">
          {service.profile.map((line, i) => (
            <StaggerItem
              as="li"
              key={line}
              className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-4 border-t border-current/25 py-6 last:border-b"
            >
              <span className="label pt-2">{String(i + 1).padStart(2, "0")}</span>
              <span className="standfirst max-w-[46ch]">{line}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Who the service is for, and what the firm will need. Shared content, placed differently by each page. */
export function WhoFor({ service, ground }: { service: Service; ground: Ground }) {
  if (!service.whoFor) return null;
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
          {service.needs ? (
            <>
              <h3 className="label mt-14">What we will need from you</h3>
              <p className="mt-4 max-w-[52ch]">
                <Fill value={service.needs} block />
              </p>
            </>
          ) : null}
          <div className="mt-10">
            <DraftNote />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Questions clients ask, where a page has them: the questions are proposed and
 * every answer is the firm's to give. Then the way on to the other areas.
 */
export function Questions({ service, ground }: { service: Service; ground: Ground }) {
  if (service.questions.length === 0) return <OtherAreas service={service} ground={ground} />;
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

/** Where to go next from a service page: the related article while Insights is on, then the other areas. */
function Further({ service }: { service: Service }) {
  const article = site.features.insights ? insights.find((i) => i.serviceSlug === service.slug) : undefined;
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
                <ArrowLink href={`/expertise/${other.slug}`}>{other.shortName}</ArrowLink>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </aside>
  );
}

/** The other practice areas, set as a closing index on pages that have no questions. */
export function OtherAreas({ service, ground }: { service: Service; ground: Ground }) {
  const others = services.filter((s) => s.slug !== service.slug);
  return (
    <section data-ground={ground} className="section" aria-labelledby="other-areas">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label">The firm&rsquo;s other work</p>
            <h2 id="other-areas" className="display display-lg mt-6 max-w-[16ch]">
              Other areas of practice.
            </h2>
          </div>
          <ArrowLink href="/expertise">All expertise</ArrowLink>
        </Reveal>
        <Stagger as="ul" className="mt-12 grid sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-4">
          {others.map((other) => (
            <StaggerItem as="li" key={other.slug} className="border-t border-current/25">
              <Link href={`/expertise/${other.slug}`} className="group block py-6">
                <span className="label block opacity-80">{other.number}</span>
                <span className="display display-sm mt-3 block">
                  <span className="link">{other.shortName}</span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-10">
          <DraftNote>Draft copy, for the firm&rsquo;s review. Nothing on this page is legal advice</DraftNote>
        </div>
      </div>
    </section>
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
