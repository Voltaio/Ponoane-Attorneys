import type { Metadata } from "next";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { SectionHead } from "@/components/sections/SectionHead";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { ArrowLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Plate } from "@/components/ui/Plate";
import { TopZone } from "@/components/ui/TopZone";
import { firm } from "@/content/firm";
import { people } from "@/content/people";
import { site } from "@/content/site";
import { absolute, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const director = people[0]!;

export const metadata: Metadata = pageMetadata({
  title: `${director.name}, ${director.role}`,
  description: `${director.name}, attorney, notary public and conveyancer in ${site.city}: admitted in 1999, founder of ${site.legalName} in ${site.founded.year}, with right of appearance in the High Court, the Supreme Court of Appeal and the Constitutional Court.`,
  path: "/our-people",
});

const BNG_PLACES = [
  "Mangaung (Botshabelo)",
  "Bloemfontein (Heidedal)",
  "Nala Local Municipality",
  "Tswelopele Local Municipality",
  "Metsimaholo Local Municipality",
];

/**
 * Our People. Mr Ponoane does not wish his photograph to appear on the
 * website, so there is none here and no place held for one. He is presented
 * in words, from the firm's company profile, with still-life and
 * architectural plates from the campaign for atmosphere. Only he is
 * profiled: the firm has named no other practitioner for the site.
 */
export default function OurPeoplePage() {
  const [opening, ...rest] = director.biography;
  // What he has built: three of the firm's achievements.
  const built = [firm.achievements.items[0]!, firm.achievements.items[1]!, firm.achievements.items[5]!];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Our People", path: "/our-people" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: director.name,
          jobTitle: director.role,
          worksFor: { "@type": "LegalService", name: site.name, url: absolute("/") },
          alumniOf: "University of Durban-Westville",
          url: absolute("/our-people"),
        }}
      />

      <header data-ground="ivory" className="relative">
        <TopZone tone="light" />
        <div className="wrap mast">
          <p className="eyebrow">Leadership</p>
          <h1 className="display display-xl mt-7 max-w-[22ch]">
            {director.name} <em className="postnominal">BA LLB</em>
          </h1>
          <Reveal delay={150}>
            <p className="lead mt-7 max-w-[40ch]">
              {director.role} and senior partner. {director.offices.join(", ")}.
            </p>
          </Reveal>
        </div>
      </header>

      {/* The profile */}
      <section data-ground="ivory" aria-label="Profile" className="pb-[clamp(4.5rem,9vw,8.5rem)]">
        <div className="wrap grid gap-[clamp(2.5rem,6vw,5.5rem)] md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <div className="sticky-col">
            <figure>
              <Plate id="statutes" ratio="4 / 5" ratioSmall="4 / 3" sizes="(min-width: 64rem) 27rem, 100vw" priority />
              <figcaption className="plate-note">
                <span className="caption">BA and LLB, University of Durban-Westville.</span>
              </figcaption>
            </figure>
            <h2 className="eyebrow mt-10">Right of appearance</h2>
            <ul className="rows small mt-5">
              {director.appearance.map((court) => (
                <li key={court} className="flex gap-5 py-3">
                  <span className="mt-[0.85em] h-px w-4 flex-none bg-champagne" aria-hidden="true" />
                  {court}
                </li>
              ))}
            </ul>
          </div>

          <div>
            {opening ? (
              <Reveal>
                <p className="lead max-w-[38ch]">{opening}</p>
              </Reveal>
            ) : null}
            <Reveal delay={100} className="body mt-8 max-w-[62ch]">
              {rest.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Reveal>

            <h2 className="eyebrow mt-[clamp(3rem,5vw,4.5rem)]">Appointments</h2>
            <ul className="rows mt-5">
              {director.appointments.map((item, i) => (
                <Reveal as="li" key={item} delay={i * 60} className="py-4">
                  {item}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Admissions and foundation */}
      <section data-ground="stone" aria-labelledby="people-admissions" className="section">
        <div className="wrap">
          <SectionHead eyebrow="Admissions and foundation" title="From articles in Durban to a firm in Bloemfontein." id="people-admissions" measure="19ch" />
          <ol className="timeline mt-[clamp(3rem,6vw,5rem)]">
            {director.timeline.map((step, i) => (
              <Reveal as="li" key={step.when} delay={i * 80}>
                <p className="display display-sm">{step.when}</p>
                <h3 className="mt-3 text-[0.9375rem] font-medium leading-snug">{step.title}</h3>
                <p className="small text-quiet mt-1.5 max-w-[30ch]">{step.note}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* The Deeds Office */}
      <section data-ground="ivory" aria-labelledby="people-deeds" className="section">
        <div className="wrap grid items-center gap-[clamp(2.5rem,6vw,5.5rem)] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <Plate id="deedsDesk" ratio="4 / 3" sizes="(min-width: 64rem) 34rem, 100vw" />
          <div>
            <p className="eyebrow">Deeds Office, Bloemfontein</p>
            <RevealText id="people-deeds" className="display display-lg mt-6" text="Homes registered in their owners' names." measure="15ch" />
            <Reveal delay={140}>
              <p className="mt-6 max-w-[52ch]">
                Under BNG projects of the Department of Human Settlement, Mr Ponoane has attended to the registration of properties at the Deeds
                Office in Bloemfontein for these places.
              </p>
              <ul className="rows small mt-7 max-w-[30rem]">
                {BNG_PLACES.map((place) => (
                  <li key={place} className="py-3">
                    {place}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <ArrowLink href="/services/property-notaries-conveyancing">Property law, notaries and conveyancing</ArrowLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section data-ground="ivory" aria-labelledby="people-experience" className="section rule-top">
        <div className="wrap grid gap-[clamp(2.5rem,6vw,5.5rem)] md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <div>
            <p className="eyebrow">Practice experience</p>
            <RevealText id="people-experience" className="display display-lg mt-6" text="Twenty years and more in every field." measure="13ch" />
            <Reveal delay={140}>
              <p className="caption mt-6 max-w-[34ch]">His years of experience, field by field.</p>
            </Reveal>
          </div>
          <ul className="rows md:mt-[3.25rem]">
            {director.experience.map((item, i) => (
              <Reveal as="li" key={item.field} delay={Math.min(i, 5) * 50} className="years">
                <span>{item.field}</span>
                <span className="years-figure">
                  {item.years} <span className="sr-only">years</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* What he has built */}
      <section data-ground="navy" aria-labelledby="people-built" className="section">
        <div className="wrap">
          <div className="grid items-end gap-[clamp(2.5rem,6vw,5.5rem)] md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
            <div>
              <p className="eyebrow">His contribution to the firm</p>
              <RevealText id="people-built" className="display display-lg mt-6" text="A firm built from one desk, without a backer." measure="15ch" />
            </div>
            <Plate id="sealStatue" ratio="16 / 10" sizes="(min-width: 64rem) 32rem, 100vw" />
          </div>
          <ul className="cells mt-[clamp(3rem,6vw,5rem)]" data-cols="3">
            {built.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 70}>
                <h3 className="display display-sm">{item.title}</h3>
                <p className="small text-quiet mt-3 max-w-[42ch]">{item.body}</p>
              </Reveal>
            ))}
          </ul>
          <div className="rule-top" />
        </div>
      </section>

      <ClosingCall />
    </>
  );
}
