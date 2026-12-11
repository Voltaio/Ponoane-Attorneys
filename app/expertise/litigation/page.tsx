import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { Questions, ServiceJsonLd, WhoFor } from "@/components/sections/ServiceParts";
import { Reveal, Rule } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Figure } from "@/components/ui/Figure";
import { serviceFor, serviceMetadata } from "@/lib/service-page";

const service = serviceFor("litigation", "bands");
export const metadata = serviceMetadata("litigation");

/** Litigation, dark throughout. Its device is the stages of a matter as wide horizontal bands. */
export default function LitigationPage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <PageHero ground="navy" label={`${service.number} Expertise · ${service.name}`} ghost={service.number}>
        <RevealText as="h1" className="display display-xl mt-8" text={service.name} />
        <p className="standfirst mt-10 max-w-[40ch]">{service.definition}</p>
      </PageHero>

      <div data-ground="navy" className="pb-[clamp(4rem,8vw,7rem)]">
        <Figure slot="litigation-architecture" tone="navy" />
      </div>

      <section data-ground="navy" aria-labelledby="stages">
        <h2 id="stages" className="wrap label pb-6">
          The stages of a matter
        </h2>
        <ol>
          {service.stages.map((stage, i) => (
            <li key={stage.title} className="relative">
              <Rule />
              <Reveal className="wrap grid gap-4 py-[clamp(2.25rem,5vw,4.5rem)] md:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1fr)] md:items-baseline md:gap-10">
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display text-[clamp(2rem,4.4vw,3.75rem)] leading-none">{stage.title}</h3>
                <p className="max-w-[46ch]">{stage.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="border-t border-ivory/20" />
      </section>

      <WhoFor service={service} ground="navy" />
      <div data-ground="navy" className="border-t border-ivory/20" />
      <Questions service={service} ground="navy" />
      <ClosingCall />
    </>
  );
}
