import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { ProfileFacts, Questions, ServiceJsonLd, WhoFor } from "@/components/sections/ServiceParts";
import { Figure } from "@/components/ui/Figure";
import { Fill } from "@/components/ui/Placeholder";
import { RevealText } from "@/components/motion/RevealText";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Spine } from "@/components/motion/Spine";
import { serviceFor, serviceMetadata } from "@/lib/service-page";

const service = serviceFor("conveyancing", "timeline");
export const metadata = serviceMetadata("conveyancing");

/** Property law and conveyancing, on ivory. Its device is a numbered vertical timeline with the beam as its spine. */
export default function ConveyancingPage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <PageHero ground="ivory" label={`${service.number} Expertise · ${service.name}`} ghost={service.number}>
        <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
          <RevealText as="h1" className="display display-xl max-w-[10ch]" text={service.name} />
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

      {/* Where the firm has registered property: the places the profile names, set like a register. */}
      <section data-ground="navy" className="section" aria-labelledby="registrations">
        <span className="ghost right-[-0.04em] top-[0.08em]" aria-hidden="true">
          BNG
        </span>
        <div className="wrap grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-20">
          <Reveal>
            <p className="label">The firm&rsquo;s record</p>
            <RevealText id="registrations" className="display display-lg mt-6 max-w-[12ch]" text={service.registrations.heading} />
            <p className="mt-8 max-w-[40ch]">{service.registrations.body}</p>
          </Reveal>
          <Stagger as="ul" className="md:pt-4">
            {service.registrations.places.map((place, i) => (
              <StaggerItem
                as="li"
                key={place}
                className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-baseline gap-4 border-t border-ivory/25 py-5 last:border-b"
              >
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-[clamp(1.5rem,2.8vw,2.5rem)] leading-[1.1]">{place}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section data-ground="stone" className="section" aria-labelledby="estates">
        <div className="wrap grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-end md:gap-20">
          <div>
            <p className="label">Estates</p>
            <RevealText id="estates" className="display display-lg mt-6 max-w-[12ch]" text={service.estates.heading} />
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-[42ch] text-lg">{service.estates.body}</p>
            <p className="mt-5 max-w-[46ch]">
              <Fill value={service.estates.scope} block />
            </p>
          </Reveal>
        </div>
      </section>

      <ProfileFacts service={service} ground="ivory" />
      <WhoFor service={service} ground="stone" />
      <Questions service={service} ground="ivory" />
      <ClosingCall />
    </>
  );
}
