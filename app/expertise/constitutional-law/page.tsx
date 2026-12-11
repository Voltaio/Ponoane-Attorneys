import { ClosingCall } from "@/components/sections/ClosingCall";
import { ForumLine } from "@/components/sections/ForumLine";
import { PageHero } from "@/components/sections/PageHero";
import { ProfileFacts, Questions, ServiceJsonLd, WhoFor } from "@/components/sections/ServiceParts";
import { DraftNote } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Scrub } from "@/components/motion/Scrub";
import { serviceFor, serviceMetadata } from "@/lib/service-page";

const service = serviceFor("constitutional-law", "ladder");
export const metadata = serviceMetadata("constitutional-law");

/** Constitutional law, on navy. Its device is the ladder of courts, each standing a step above the last. */
export default function ConstitutionalLawPage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <PageHero ground="navy" label={`${service.number} Expertise · ${service.name}`} ghost={service.number}>
        <RevealText as="h1" className="display display-xl mt-8 max-w-[9ch]" text={service.name} />
        <Reveal delay={0.25}>
          <p className="standfirst mt-10 max-w-[42ch] md:ml-auto">{service.definition}</p>
        </Reveal>
      </PageHero>

      {/* The firm's own words on why it does this work, read by scrolling. */}
      <section data-ground="navy" className="section border-t border-ivory/15" aria-labelledby="tool">
        <div className="wrap">
          <p className="label">From the firm&rsquo;s mission</p>
          <Scrub
            as="h2"
            id="tool"
            className="display mt-8 max-w-[16ch] text-[clamp(2.25rem,6.2vw,6rem)] leading-[1.0] tracking-[-0.02em] italic"
            text={service.statement}
          />
        </div>
      </section>

      <section data-ground="ivory" className="section" aria-labelledby="courts">
        <div className="wrap">
          <Reveal className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
            <div>
              <p className="label">Right of appearance</p>
              <h2 id="courts" className="display display-lg mt-6 max-w-[15ch]">
                From the High Court to the Constitutional Court.
              </h2>
            </div>
            <p className="max-w-[42ch] md:justify-self-end">
              The firm&rsquo;s profile records that Mr Ponoane has right of appearance in each of these courts.
            </p>
          </Reveal>
          <ForumLine
            label="Courts in which Mr Ponoane has right of appearance, lowest first"
            size="lg"
            items={service.courts}
            className="mt-14 md:mt-20"
          />
          <div className="mt-12">
            <DraftNote>The notes on each court are general, for the firm&rsquo;s review</DraftNote>
          </div>
        </div>
      </section>

      <ProfileFacts service={service} ground="stone" />
      <WhoFor service={service} ground="ivory" />
      <Questions service={service} ground="stone" />
      <ClosingCall />
    </>
  );
}
