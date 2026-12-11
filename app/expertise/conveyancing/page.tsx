import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { Questions, ServiceJsonLd, WhoFor } from "@/components/sections/ServiceParts";
import { Figure } from "@/components/ui/Figure";
import { Fill } from "@/components/ui/Placeholder";
import { RevealText } from "@/components/motion/RevealText";
import { Reveal } from "@/components/motion/Reveal";
import { Spine } from "@/components/motion/Spine";
import { serviceFor, serviceMetadata } from "@/lib/service-page";

const service = serviceFor("conveyancing", "timeline");
export const metadata = serviceMetadata("conveyancing");

/** Conveyancing, on ivory. Its device is a numbered vertical timeline with the beam as its spine. */
export default function ConveyancingPage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <PageHero ground="ivory" label={`${service.number} Expertise · ${service.name}`} ghost={service.number}>
        <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
          <RevealText as="h1" className="display display-xl" text={service.name} />
          <p className="standfirst max-w-[36ch]">{service.definition}</p>
        </div>
      </PageHero>

      <section data-ground="ivory" className="pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="transfer-steps">
        <div className="wrap">
          <div className="grid gap-10 border-t border-navy/25 pt-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-20">
            <div className="md:sticky md:top-28 md:self-start">
              <p className="label">The transfer, step by step</p>
              <h2 id="transfer-steps" className="display display-md mt-6 max-w-[14ch]">
                From signature to registration.
              </h2>
              <p className="mt-8 max-w-[34ch]">
                <span className="label mb-2 block">How long it takes</span>
                <Fill value={service.duration} block />
              </p>
            </div>
            {/* The spine: one hairline with a pivot mark at each step, filled as the reader moves down it. */}
            <Spine>
              <ol>
                {service.steps.map((step, i) => (
                  <Reveal as="li" key={step.title} className="relative grid grid-cols-[1.125rem_minmax(0,1fr)] gap-6 pb-12 last:pb-0 md:gap-10">
                    <span className="relative mt-[0.9rem] block h-px w-[1.125rem] bg-navy" aria-hidden="true" />
                    <div>
                      <p className="label">{String(i + 1).padStart(2, "0")}</p>
                      <h3 className="display display-sm mt-2">{step.title}</h3>
                      <p className="mt-3 max-w-[50ch]">{step.body}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </Spine>
          </div>
        </div>
      </section>

      <div data-ground="ivory" className="pb-[clamp(5rem,11vw,10rem)]">
        <div className="wrap">
          <Figure slot="conveyancing-documents" sizes="(min-width: 64rem) 62vw, 100vw" className="md:ml-auto md:w-[62%]" />
        </div>
      </div>

      <WhoFor service={service} ground="stone" />
      <Questions service={service} ground="ivory" />
      <ClosingCall />
    </>
  );
}
