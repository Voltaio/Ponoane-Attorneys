import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { ProfileFacts, Questions, ServiceJsonLd, WhoFor } from "@/components/sections/ServiceParts";
import { ArrowLink } from "@/components/ui/Button";
import { Fill } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { serviceFor, serviceMetadata } from "@/lib/service-page";

const service = serviceFor("commercial-banking-insurance", "routes");
export const metadata = serviceMetadata("commercial-banking-insurance");

/** Commercial, banking and insurance law, on ivory. Its device is the two routes the profile names: the ombud offices and the courts. */
export default function CommercialPage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <PageHero ground="ivory" label={`${service.number} Expertise · ${service.shortName}`} ghost={service.number}>
        <RevealText
          as="h1"
          className="display mt-8 max-w-[13ch] text-[clamp(2.5rem,6.4vw,6rem)] leading-[1.0] tracking-[-0.02em]"
          text={service.name}
        />
        <Reveal delay={0.25}>
          <p className="standfirst mt-10 max-w-[44ch]">{service.definition}</p>
        </Reveal>
      </PageHero>

      {/* Two routes, each drawn as a line that crosses the page as it is reached. */}
      <div aria-label="The two routes a matter can take">
        {service.routes.map((route, i) => (
          <section key={route.heading} data-ground={i === 0 ? "navy" : "stone"} className="section" aria-labelledby={`route-${i}`}>
            <div className="wrap">
              <p className="label">Route {String(i + 1).padStart(2, "0")}</p>
              <RevealText
                id={`route-${i}`}
                className="display mt-6 max-w-[14ch] text-[clamp(2.375rem,6vw,5.75rem)] leading-[1.0] tracking-[-0.02em]"
                text={route.heading}
              />
              <span className="route-line mt-10 md:mt-14" aria-hidden="true" />
              <Reveal className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-20">
                <p className="max-w-[40ch] text-lg">{route.body}</p>
                <div className="max-w-[46ch]">
                  {route.scope ? (
                    <p>
                      <Fill value={route.scope} block />
                    </p>
                  ) : null}
                  {route.link ? <ArrowLink href={route.link.href}>{route.link.label}</ArrowLink> : null}
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <section data-ground="ivory" className="section" aria-labelledby="contracts">
        <div className="wrap grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end md:gap-20">
          <div>
            <p className="label">Before a dispute</p>
            <RevealText id="contracts" className="display display-lg mt-6 max-w-[14ch]" text={service.contracts.heading} />
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-[40ch] text-lg">{service.contracts.body}</p>
          </Reveal>
        </div>
      </section>

      <ProfileFacts service={service} ground="stone" />
      <WhoFor service={service} ground="ivory" />
      <Questions service={service} ground="stone" />
      <ClosingCall />
    </>
  );
}
