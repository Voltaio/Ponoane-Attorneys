import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { ProfileFacts, Questions, ServiceJsonLd } from "@/components/sections/ServiceParts";
import { Fill } from "@/components/ui/Placeholder";
import { Reveal, Rule } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { serviceFor, serviceMetadata } from "@/lib/service-page";

const service = serviceFor("forensic-compliance", "pair");
export const metadata = serviceMetadata("forensic-compliance");

/** Forensic investigation and legal compliance, on navy. Its device is a file of two parts, ruled like a dossier. */
export default function ForensicPage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <PageHero ground="navy" label={`${service.number} Expertise · ${service.shortName}`} ghost={service.number}>
        <RevealText
          as="h1"
          className="display mt-8 max-w-[14ch] text-[clamp(2.5rem,6.4vw,6rem)] leading-[1.0] tracking-[-0.02em]"
          text={service.name}
        />
        <Reveal delay={0.25}>
          <p className="standfirst mt-10 max-w-[44ch]">{service.definition}</p>
        </Reveal>
      </PageHero>

      <section data-ground="navy" className="pb-[clamp(5rem,11vw,10rem)]" aria-label="The two parts of this work">
        <div className="wrap">
          <div className="flex items-baseline justify-between border-b border-ivory pb-4">
            <p className="label">The file</p>
            <p className="label" aria-hidden="true">
              02 parts
            </p>
          </div>
          <div className="grid md:grid-cols-2">
            {service.halves.map((half, i) => (
              <Reveal
                key={half.name}
                delay={i * 0.12}
                className="relative py-12 md:py-16 md:[&:first-child]:pr-16 md:[&:last-child]:border-l md:[&:last-child]:border-ivory/25 md:[&:last-child]:pl-16"
              >
                <Rule edge="bottom" />
                <p className="label">Part {i === 0 ? "A" : "B"}</p>
                <h2 className="display display-lg mt-6 max-w-[10ch]">{half.name}</h2>
                <p className="mt-6 max-w-[34ch] text-lg">{half.body}</p>
                <h3 className="label mt-12">What the firm does here</h3>
                <p className="mt-3 max-w-[44ch]">
                  <Fill value={half.scope} block />
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProfileFacts service={service} ground="ivory" />
      <Questions service={service} ground="stone" />
      <ClosingCall />
    </>
  );
}
