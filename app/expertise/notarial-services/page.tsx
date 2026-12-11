import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { ProfileFacts, Questions, ServiceJsonLd, WhoFor } from "@/components/sections/ServiceParts";
import { DraftNote } from "@/components/ui/Placeholder";
import { Reveal, Rule, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Figure } from "@/components/ui/Figure";
import { serviceFor, serviceMetadata } from "@/lib/service-page";

const service = serviceFor("notarial-services", "ledger");
export const metadata = serviceMetadata("notarial-services");

/** Notarial services, on stone. Its device is a ledger: document types in a two-column register. */
export default function NotarialPage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <PageHero ground="stone" label={`${service.number} Expertise · ${service.name}`} ghost={service.number}>
        <RevealText as="h1" className="display display-xl mt-8 max-w-[10ch]" text={service.name} />
        <p className="standfirst mt-10 max-w-[44ch] md:ml-auto">{service.definition}</p>
      </PageHero>

      <section data-ground="stone" className="pb-[clamp(5rem,11vw,10rem)]" aria-labelledby="register">
        <div className="wrap">
          <div className="flex items-baseline justify-between border-b border-navy pb-4">
            <h2 id="register" className="label">
              What a notary attends to
            </h2>
            <p className="label" aria-hidden="true">
              {String(service.entries.length).padStart(2, "0")} entries
            </p>
          </div>
          <Stagger as="ol" className="grid md:grid-cols-2 md:gap-x-16">
            {service.entries.map((entry, i) => (
              <StaggerItem as="li" key={entry.document} className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 py-7">
                <Rule edge="bottom" />
                <span className="label pt-2">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display display-sm">{entry.document}</h3>
                  <p className="mt-2 max-w-[44ch]">{entry.note}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10">
            <DraftNote>A general account of notarial work. For the firm to confirm which of these it offers</DraftNote>
          </div>
        </div>
      </section>

      {/* The one champagne band this page is allowed: documents going abroad. */}
      <section data-ground="champagne" aria-labelledby="abroad">
        <div className="wrap grid gap-10 py-[clamp(4rem,8vw,7rem)] md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center md:gap-20">
          <Figure slot="notarial-seal" tone="ivory" sizes="(min-width: 64rem) 52vw, 100vw" />
          <div>
            <RevealText id="abroad" className="display display-lg max-w-[12ch]" text="Documents going abroad." />
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-[44ch] text-lg">{service.abroad}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <ProfileFacts service={service} ground="navy" />
      <WhoFor service={service} ground="ivory" />
      <Questions service={service} ground="stone" />
      <ClosingCall />
    </>
  );
}
