import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { ForumLine } from "@/components/sections/ForumLine";
import { PortraitSlot } from "@/components/sections/HomeSections";
import { JsonLd } from "@/components/ui/JsonLd";
import { DraftNote, Fill, Placeholder } from "@/components/ui/Placeholder";
import { Reveal, Stagger, StaggerItem, Wipe } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Spine } from "@/components/motion/Spine";
import { otherPractitioners, people, type Person } from "@/content/people";
import { site } from "@/content/site";
import { isPending, type Fact } from "@/content/types";
import { absolute, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { TopZone } from "@/components/ui/TopZone";

const lead = people[0];

export const metadata: Metadata = pageMetadata({
  title: lead ? `${lead.name}, ${isPending(lead.role) ? "attorney" : lead.role}` : "Our people",
  description:
    "Monise Jacob Ponoane, Managing Director of Ponoane Attorneys in Bloemfontein: attorney since 1999, conveyancer since 2000 and notary public since 2004.",
  path: "/our-people",
});

function Lines({ label, value }: { label: string; value: Fact<readonly string[]> }) {
  return (
    <div className="border-t border-ivory/25 py-6">
      <h3 className="label">{label}</h3>
      {isPending(value) ? (
        <p className="mt-3">
          <Placeholder block>{value.needed}</Placeholder>
        </p>
      ) : (
        <ul className="mt-3 space-y-1.5">
          {value.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Block({ label, heading, children, id }: { label: string; heading: string; children: ReactNode; id: string }) {
  return (
    <section aria-labelledby={id} className="border-t border-ivory/25 py-[clamp(3.5rem,7vw,6rem)]">
      <Reveal>
        <p className="label">{label}</p>
        <h2 id={id} className="display display-lg mt-5 max-w-[14ch]">
          {heading}
        </h2>
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Profile({ person }: { person: Person }) {
  return (
    <article className="grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)]">
      <Wipe className="md:sticky md:top-[var(--header-h)] md:h-[calc(100svh-var(--header-h))]">
        {isPending(person.portrait) ? (
          <div className="h-full [&>.portrait-slot]:h-full [&>.portrait-slot]:md:aspect-auto">
            <PortraitSlot name={person.name} />
          </div>
        ) : (
          <Image
            src={person.portrait.src}
            alt={person.portrait.alt}
            width={person.portrait.width}
            height={person.portrait.height}
            sizes="(min-width: 64rem) 50vw, 100vw"
            className="h-full w-full object-cover"
          />
        )}
      </Wipe>
      <div className="px-[var(--gutter)] pb-10 pt-14 md:pl-[clamp(2.5rem,5vw,5rem)] md:pt-24">
        <div className="max-w-[38rem]">
          <p className="label">Our people</p>
          <RevealText as="h1" className="display display-xl mt-6" text={person.name} />
          <Reveal delay={0.25}>
            <p className="label mt-7">
              <Fill value={person.role} /> · {person.offices.join(", ")}
            </p>
          </Reveal>

          <Reveal className="mt-12 grid gap-6" delay={0.1}>
            {isPending(person.biography) ? (
              <p>
                <Placeholder block>{person.biography.needed}</Placeholder>
              </p>
            ) : (
              person.biography.map((p, i) => (
                <p key={p} className={i === 0 ? "standfirst" : undefined}>
                  {p}
                </p>
              ))
            )}
          </Reveal>

          <div className="mt-14">
            <Lines label="Qualifications" value={person.qualifications} />
            <Lines label="Admissions" value={person.admissions} />
            <Lines label="Appointments" value={person.appointments} />
            <Lines label="Practice areas" value={person.practiceAreas} />
          </div>

          <Block id="appearance" label="Right of appearance" heading="From the High Court to the Constitutional Court.">
            <ForumLine
              label="Courts in which Mr Ponoane has right of appearance"
              rise={false}
              flow="down"
              items={person.appearance.map((name) => ({ name }))}
            />
          </Block>

          <Block id="career" label="Career" heading="Durban, then Bloemfontein.">
            <Spine>
              <ol>
                {person.career.map((step) => (
                  <Reveal
                    as="li"
                    key={`${step.when}-${step.what}`}
                    className="relative grid grid-cols-[1.125rem_minmax(0,1fr)] gap-6 pb-10 last:pb-0 md:gap-8"
                  >
                    <span className="relative mt-[0.55rem] block h-px w-[1.125rem] bg-ivory" aria-hidden="true" />
                    <div>
                      <p className="label">{step.when}</p>
                      <h3 className="display display-sm mt-2">{step.what}</h3>
                      {step.where ? <p className="mt-1">{step.where}</p> : null}
                    </div>
                  </Reveal>
                ))}
              </ol>
            </Spine>
          </Block>

          <Block id="experience" label="Experience" heading="In years, as the firm records them.">
            <Stagger as="ul">
              {person.experience.map((row) => (
                <StaggerItem as="li" key={row.field} className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-6 gap-y-3 py-4">
                  <span>{row.field}</span>
                  <span className="display text-[clamp(1.75rem,3vw,2.5rem)] leading-none">
                    {row.years}
                    <span className="label ml-2 align-middle">years</span>
                  </span>
                  <span className="bar col-span-2" style={{ "--v": row.years / 25 } as CSSProperties} aria-hidden="true">
                    <span />
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
            <div className="mt-8">
              <DraftNote>Figures as given in the company profile. For the firm to confirm they are current</DraftNote>
            </div>
          </Block>
        </div>
      </div>
    </article>
  );
}

/** Our People, on navy. A portrait held in place beside the profile, which is built to grow from one person to several. */
export default function OurPeoplePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Our People", path: "/our-people" }])} />
      {lead ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Person",
            name: lead.name,
            jobTitle: isPending(lead.role) ? undefined : lead.role,
            worksFor: { "@type": "LegalService", name: site.name, url: absolute("/") },
            alumniOf: "University of Durban-Westville",
            url: absolute("/our-people"),
          }}
        />
      ) : null}
      <div data-ground="navy" className="relative pt-[var(--header-h)]">
        <TopZone tone="dark" short />
        {people.map((person) => (
          <Profile key={person.slug} person={person} />
        ))}
        <div className="wrap border-t border-ivory/20 py-14">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-20">
            <h2 className="label">The rest of the firm</h2>
            <p className="max-w-[60ch]">
              <Fill value={otherPractitioners} block />
            </p>
          </div>
        </div>
      </div>
      <ClosingCall />
    </>
  );
}
