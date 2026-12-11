import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { ProfileFacts, Questions, ServiceJsonLd } from "@/components/sections/ServiceParts";
import { Fill } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { serviceFor, serviceMetadata } from "@/lib/service-page";

const service = serviceFor("environmental-medico-legal", "pair");
export const metadata = serviceMetadata("environmental-medico-legal");

/** Environmental law and medico-legal rights, on ivory. Its device is a diptych: the two fields as facing panels. */
export default function EnvironmentalPage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <PageHero ground="ivory" label={`${service.number} Expertise · ${service.shortName}`} ghost={service.number}>
        <div className="mt-8 text-center">
          <RevealText
            as="h1"
            className="display mx-auto max-w-[14ch] text-[clamp(2.5rem,6.4vw,6rem)] leading-[1.0] tracking-[-0.02em]"
            text={service.name}
          />
          <Reveal delay={0.25}>
            <p className="standfirst mx-auto mt-10 max-w-[46ch]">{service.definition}</p>
          </Reveal>
        </div>
      </PageHero>

      <div className="grid md:grid-cols-2">
        {service.halves.map((half, i) => (
          <section
            key={half.name}
            data-ground={i === 0 ? "stone" : "navy"}
            className="scene-clip flex min-h-[clamp(26rem,74svh,46rem)] flex-col justify-between px-[var(--gutter)] py-[clamp(3rem,6vw,5rem)]"
            aria-labelledby={`half-${i}`}
          >
            <span className="ghost right-[-0.05em] top-[0.1em] !text-[clamp(11rem,24vw,24rem)]" aria-hidden="true">
              {i === 0 ? "i" : "ii"}
            </span>
            <Reveal>
              <p className="label">{i === 0 ? "The one field" : "The other"}</p>
              <RevealText
                id={`half-${i}`}
                className="display mt-6 max-w-[9ch] text-[clamp(2.5rem,5vw,5rem)] leading-[1.0] tracking-[-0.02em]"
                text={half.name}
              />
            </Reveal>
            <Reveal delay={0.15} className="mt-16 max-w-[34rem]">
              <p className="text-lg">{half.body}</p>
              <h3 className="label mt-10">What the firm does here</h3>
              <p className="mt-3">
                <Fill value={half.scope} block />
              </p>
            </Reveal>
          </section>
        ))}
      </div>

      <ProfileFacts service={service} ground="ivory" />
      <Questions service={service} ground="stone" />
      <ClosingCall />
    </>
  );
}
