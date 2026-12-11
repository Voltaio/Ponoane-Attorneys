import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { PracticeBlock } from "@/components/sections/PracticeBlocks";
import { PractitionerPanel } from "@/components/sections/PractitionerPanel";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { Plate } from "@/components/ui/Plate";
import { firm } from "@/content/firm";
import { getService, services } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ ...service.meta, path: `/services/${service.slug}` });
}

/**
 * A practice brief. It opens on the field's own photograph, then sets out
 * what the work is, what it covers, who it serves, how it runs and what the
 * firm brings to it, with the practitioner who leads it held beside the text.
 * The parts in the middle differ from field to field; they are chosen in
 * content/services.ts.
 */
export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const index = services.indexOf(service);
  const previous = services[(index - 1 + services.length) % services.length]!;
  const next = services[(index + 1) % services.length]!;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />

      <header className="mast-photo on-photo" data-top="dark">
        <Plate id={service.plate} fill scrim="base" priority reveal={false} sizes="100vw" />
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumbs small">
            <Link href="/services">
              <span className="link">Practice areas</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.shortName}</span>
          </nav>
          <h1 className="display display-xl mt-4 max-w-[17ch]">{service.name}</h1>
          <p className="small mt-6">{service.forums.join(" · ")}</p>
        </div>
      </header>

      <div data-ground="ivory" className="section">
        <div className="wrap grid gap-[clamp(3rem,6vw,5.5rem)] md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
          <article>
            <p className="eyebrow">Overview</p>
            <Reveal>
              <p className="lead mt-6 max-w-[40ch]">{service.lead}</p>
              <div className="body mt-7 max-w-[62ch]">
                {service.body.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Reveal>

            <section className="mt-[clamp(3rem,5vw,4.5rem)]">
              <h2 className="eyebrow">What the work covers</h2>
              <ul className="rows mt-6">
                {service.scope.map((item, i) => (
                  <Reveal as="li" key={item} delay={Math.min(i, 4) * 50} className="flex gap-5 py-4">
                    <span className="mt-[0.9em] h-px w-4 flex-none bg-champagne" aria-hidden="true" />
                    <span>{item}</span>
                  </Reveal>
                ))}
              </ul>
            </section>

            {service.clients ? (
              <section className="mt-[clamp(3rem,5vw,4.5rem)]">
                <h2 className="eyebrow">{service.clients.heading}</h2>
                {service.clients.intro ? <p className="mt-6 max-w-[56ch]">{service.clients.intro}</p> : null}
                <ul className="ticks mt-6 max-w-[62ch]">
                  {service.clients.items.map((item, i) => (
                    <Reveal as="li" key={item} delay={Math.min(i, 4) * 50}>
                      {item}
                    </Reveal>
                  ))}
                </ul>
              </section>
            ) : null}

            {service.blocks.map((block) => (
              <PracticeBlock key={block.heading} block={block} />
            ))}

            <section className="mt-[clamp(3.5rem,6vw,5rem)]">
              <p className="eyebrow">How the firm assists</p>
              <h2 className="display display-md mt-6 max-w-[22ch]">{service.value.heading}</h2>
              <Reveal className="body mt-5 max-w-[62ch]">
                {service.value.body.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </Reveal>
            </section>

            <figure className="mt-[clamp(3.5rem,6vw,5rem)]">
              <Plate id={service.companion} ratio="16 / 9" ratioSmall="4 / 3" sizes="(min-width: 64rem) 46rem, 100vw" />
              <figcaption className="plate-note">
                <span className="caption max-w-[60ch] [text-wrap:balance]">{service.note}</span>
              </figcaption>
            </figure>
          </article>

          <div className="sticky-col grid gap-5">
            <PractitionerPanel service={service} />
            <div data-ground="stone" className="panel">
              <p className="eyebrow">{firm.standing.heading}</p>
              <p className="small mt-4">{firm.standing.body}</p>
            </div>
          </div>
        </div>
      </div>

      <nav aria-label="More practice areas" data-ground="ivory" className="rule-top">
        <div className="wrap grid sm:grid-cols-2">
          <Link href={`/services/${previous.slug}`} className="group block py-8 sm:pr-8">
            <span className="small text-quiet flex items-center gap-2">
              <span className="arrow" aria-hidden="true">
                &larr;
              </span>
              Previous
            </span>
            <span className="display display-sm mt-2 block">
              <span className="link">{previous.name}</span>
            </span>
          </Link>
          <Link href={`/services/${next.slug}`} className="group block border-t border-[var(--hairline)] py-8 sm:border-l sm:border-t-0 sm:pl-8 sm:text-right">
            <span className="small text-quiet flex items-center gap-2 sm:justify-end">
              Next
              <span className="arrow" aria-hidden="true">
                &rarr;
              </span>
            </span>
            <span className="display display-sm mt-2 block">
              <span className="link">{next.name}</span>
            </span>
          </Link>
        </div>
      </nav>

      <ClosingCall />
    </>
  );
}
