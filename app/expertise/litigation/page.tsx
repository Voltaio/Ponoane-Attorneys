import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { ForumLine } from "@/components/sections/ForumLine";
import { ProfileFacts, Questions, ServiceJsonLd, WhoFor } from "@/components/sections/ServiceParts";
import { Fill } from "@/components/ui/Placeholder";
import { Reveal, Rule, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Figure } from "@/components/ui/Figure";
import { serviceFor, serviceMetadata } from "@/lib/service-page";

const service = serviceFor("litigation", "bands");
export const metadata = serviceMetadata("litigation");

/** Civil litigation, dark throughout. Its device is the stages of a matter as wide horizontal bands, under the courts the firm appears in. */
export default function LitigationPage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <PageHero ground="navy" label={`${service.number} Expertise · ${service.name}`} ghost={service.number}>
        <RevealText as="h1" className="display display-xl mt-8" text={service.name} />
        <p className="standfirst mt-10 max-w-[40ch]">{service.definition}</p>
      </PageHero>

      <section data-ground="navy" className="pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="courts">
        <div className="wrap">
          <Reveal className="grid gap-6 border-t border-ivory/20 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
            <div>
              <p className="label">The courts</p>
              <h2 id="courts" className="display display-lg mt-6 max-w-[14ch]">
                From the lower courts to the Supreme Court of Appeal.
              </h2>
            </div>
            <p className="max-w-[42ch] md:justify-self-end">
              The Supreme Court of Appeal sits in Bloemfontein, where the firm practises. Law firms elsewhere in South
              Africa trust it as their correspondent there.
            </p>
          </Reveal>
          <ForumLine
            label="The courts in which the firm conducts civil litigation, lowest first"
            size="lg"
            items={service.courts.map((name) => ({ name }))}
            className="mt-14 md:mt-16"
          />
        </div>
      </section>

      <div data-ground="navy" className="pb-[clamp(4rem,8vw,7rem)]">
        <Figure slot="litigation-architecture" tone="navy" />
      </div>

      <section data-ground="navy" className="pb-[clamp(5rem,10vw,9rem)]" aria-labelledby="matters">
        <div className="wrap grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-20">
          <Reveal>
            <p className="label">The matters</p>
            <h2 id="matters" className="display display-md mt-6 max-w-[14ch]">
              What the firm&rsquo;s profile lists
            </h2>
            <h3 className="label mt-12">Reported cases</h3>
            <p className="mt-3 max-w-[40ch]">
              The profile records some reportable cases. <Fill value={service.reported} />
            </p>
          </Reveal>
          <Stagger as="ul" className="grid sm:grid-cols-2 sm:gap-x-12">
            {service.matters.map((matter, i) => (
              <StaggerItem as="li" key={matter} className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-3 border-t border-ivory/25 py-5">
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <span className="display display-sm">{matter}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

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

      <ProfileFacts service={service} ground="stone" />
      <WhoFor service={service} ground="navy" />
      <div data-ground="navy" className="border-t border-ivory/20" />
      <Questions service={service} ground="navy" />
      <ClosingCall />
    </>
  );
}
