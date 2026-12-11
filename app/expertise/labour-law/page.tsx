import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { ForumLine } from "@/components/sections/ForumLine";
import { ProfileFacts, Questions, ServiceJsonLd } from "@/components/sections/ServiceParts";
import { Beam } from "@/components/ui/Beam";
import { Figure } from "@/components/ui/Figure";
import { RevealText } from "@/components/motion/RevealText";
import { Fill } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import type { Side } from "@/content/services";
import { serviceFor, serviceMetadata } from "@/lib/service-page";

const service = serviceFor("labour-law", "split");
export const metadata = serviceMetadata("labour-law");

function SidePanel({ side, ground }: { side: Side; ground: "ivory" | "navy" }) {
  return (
    <div data-ground={ground} className="px-[var(--gutter)] py-[clamp(4rem,8vw,7rem)]">
      <Reveal className="mx-auto max-w-[34rem]">
        <h2 className="display display-lg">{side.heading}</h2>
        <p className="mt-6 max-w-[40ch]">{side.intro}</p>
        <ul className="mt-10">
          {side.items.map((item) => (
            <li key={item} className="border-t border-current/25 py-4 last:border-b">
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

/** Labour law. Its device is a split page: employers on one side, employees on the other, meeting at shared time limits. */
export default function LabourLawPage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <PageHero ground="ivory" label={`${service.number} Expertise · ${service.name}`} ghost={service.number}>
        <div className="mt-8 text-center">
          <RevealText as="h1" className="display display-xl" text={service.name} />
          <p className="standfirst mx-auto mt-8 max-w-[44ch]">{service.definition}</p>
        </div>
      </PageHero>

      <div data-ground="ivory" className="pb-[clamp(4rem,8vw,7rem)]">
        <div className="wrap">
          <Figure slot="labour-meeting" sizes="(min-width: 64rem) 60rem, 100vw" className="mx-auto max-w-[60rem]" />
        </div>
      </div>

      <section data-ground="ivory" className="pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="forums">
        <div className="wrap">
          <Reveal className="grid gap-6 border-t border-navy/25 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
            <div>
              <p className="label">The forums</p>
              <h2 id="forums" className="display display-lg mt-6 max-w-[14ch]">
                From the CCMA to the Labour Appeal Court.
              </h2>
            </div>
            <p className="max-w-[42ch] md:justify-self-end">
              The firm&rsquo;s profile records 25 years&rsquo; experience in the CCMA and the Labour Court, and some
              reportable cases in the Labour Court and the Labour Appeal Court.
            </p>
          </Reveal>
          <ForumLine
            label="The labour forums in which the firm acts, in the order a dispute can climb them"
            items={service.forums.map((name) => ({ name }))}
            className="mt-12 md:mt-14"
          />
        </div>
      </section>

      <div className="grid md:grid-cols-2">
        <SidePanel side={service.employers} ground="navy" />
        <SidePanel side={service.employees} ground="ivory" />
      </div>

      {/* Where the two sides meet: the same clock runs for both. */}
      <section data-ground="stone" aria-labelledby="time-limits">
        <div className="wrap py-[clamp(4rem,8vw,7rem)] text-center">
          <Beam className="mx-auto max-w-[40rem]" />
          <p className="label mt-10">Common to both sides</p>
          <h2 id="time-limits" className="display display-lg mx-auto mt-6 max-w-[16ch]">
            The time limits are short.
          </h2>
          <p className="mx-auto mt-8 max-w-[54ch] text-left">
            <Fill value={service.timeLimits} block />
          </p>
        </div>
      </section>

      <ProfileFacts service={service} ground="navy" />

      {service.needs ? (
        <section data-ground="ivory" className="pt-[clamp(4rem,8vw,7rem)]">
          <div className="wrap">
            <h2 className="label">What we will need from you</h2>
            <p className="mt-4 max-w-[52ch]">
              <Fill value={service.needs} block />
            </p>
          </div>
        </section>
      ) : null}
      <Questions service={service} ground="ivory" />
      <ClosingCall />
    </>
  );
}
