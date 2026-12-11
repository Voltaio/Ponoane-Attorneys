import type { CSSProperties } from "react";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { ProfileFacts, Questions, ServiceJsonLd } from "@/components/sections/ServiceParts";
import { ArrowLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Scrub } from "@/components/motion/Scrub";
import { serviceFor, serviceMetadata } from "@/lib/service-page";

const service = serviceFor("disciplinary-proceedings", "sectors");
export const metadata = serviceMetadata("disciplinary-proceedings");

/** Disciplinary proceedings, on stone. Its device is the three sectors the profile names, as tall columns named up their edges. */
export default function DisciplinaryPage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <PageHero ground="stone" label={`${service.number} Expertise · ${service.name}`} ghost={service.number}>
        <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-end">
          <RevealText as="h1" className="display display-xl max-w-[9ch]" text={service.name} />
          <Reveal delay={0.25}>
            <p className="standfirst max-w-[36ch]">{service.definition}</p>
          </Reveal>
        </div>
      </PageHero>

      <section data-ground="navy" aria-labelledby="sectors">
        <h2 id="sectors" className="wrap label pb-6 pt-[clamp(3rem,6vw,5rem)]">
          The three sectors the firm acts in
        </h2>
        <ul className="sectors border-t border-ivory/20">
          {service.sectors.map((sector, i) => (
            <li key={sector.name} className="sector" style={{ "--i": i } as CSSProperties}>
              <h3 className="sector-name">{sector.name}</h3>
              <div>
                <p className="label">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-4 max-w-[30ch]">{sector.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section data-ground="ivory" className="section" aria-labelledby="chair">
        <div className="wrap">
          <p className="label">In the chair</p>
          <Scrub
            as="h2"
            id="chair"
            className="display mt-8 max-w-[20ch] text-[clamp(2rem,4.8vw,4.5rem)] leading-[1.04] tracking-[-0.018em]"
            text={service.chair}
          />
          <Reveal className="mt-10">
            <ArrowLink href="/expertise/labour-law">Labour law</ArrowLink>
          </Reveal>
        </div>
      </section>

      <ProfileFacts service={service} ground="stone" />
      <Questions service={service} ground="ivory" />
      <ClosingCall />
    </>
  );
}
