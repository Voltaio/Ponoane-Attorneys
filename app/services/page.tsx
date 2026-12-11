import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { Plate } from "@/components/ui/Plate";
import { services } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Practice areas: attorneys, notaries and conveyancers in Bloemfontein",
  description:
    "The eight fields of practice of Ponoane Attorneys Inc. in Bloemfontein: constitutional law, civil litigation, commercial law, disciplinary proceedings, labour law, forensic and compliance work, environmental and medico-legal law, and property, notarial and conveyancing work.",
  path: "/services",
  absoluteTitle: true,
});

/** The practice areas, one wide row each, in the order of the firm's company profile. */
export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }])} />

      <PageHero eyebrow="Practice areas" title="Eight disciplines of legal practice." measure="13ch">
        <Reveal delay={200}>
          <p className="lead mt-8 max-w-[40ch]">
            From the Bill of Rights to the title deed. Each brief sets out what the work involves, whom it serves and how the firm can assist.
          </p>
        </Reveal>
      </PageHero>

      <section data-ground="ivory" aria-label="Practice areas" className="pb-[clamp(4rem,8vw,7rem)]">
        <ul className="wrap rule-bottom">
          {services.map((service) => (
            <li key={service.slug} className="practice-row relative">
              <div className="practice-row-plate">
                <Plate id={service.plate} ratio="16 / 10" sizes="(min-width: 64rem) 34rem, 100vw" />
              </div>
              <Reveal delay={120}>
                <h2 className="display display-lg max-w-[16ch]">
                  <Link href={`/services/${service.slug}`} className="stretched">
                    {service.name}
                  </Link>
                </h2>
                <p className="mt-5 max-w-[50ch]">{service.summary}</p>
                <ul className="ticks small mt-6 max-w-[52ch]">
                  {service.scope.slice(0, 4).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="rule-top mt-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 pt-4">
                  <p className="text-[0.8125rem] text-quiet">{service.forums.join(" · ")}</p>
                  <p className="inline-flex items-center gap-2 text-[0.90625rem] font-medium" aria-hidden="true">
                    Read the brief
                    <span className="arrow">&#8599;</span>
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <ClosingCall />
    </>
  );
}
