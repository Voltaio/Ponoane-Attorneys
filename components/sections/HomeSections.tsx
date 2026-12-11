import Link from "next/link";
import { home } from "@/content/home";
import { insights } from "@/content/insights";
import { people } from "@/content/people";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { Beam } from "@/components/ui/Beam";
import { ArrowLink } from "@/components/ui/Button";
import { DraftNote, Fill, Placeholder } from "@/components/ui/Placeholder";
import { Reveal, Stagger, StaggerItem, Wipe } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Figure } from "@/components/ui/Figure";

/** 01 Expertise, on ivory. Four full-width rows; the site's interactive moment. */
export function ExpertiseIndex() {
  const { expertise } = home;
  return (
    <section data-ground="ivory" className="section" aria-labelledby="home-expertise">
      <div className="wrap">
        <Reveal className="max-w-[60rem]">
          <p className="label">{expertise.label}</p>
          <RevealText id="home-expertise" className="display display-lg mt-6 max-w-[18ch]" text={expertise.headline} />
        </Reveal>
        <ServiceRows className="mt-16 md:mt-24" />
      </div>
    </section>
  );
}

export function ServiceRows({ className = "" }: { className?: string }) {
  return (
    <ul className={`xp-list ${className}`}>
      {services.map((s) => (
        <li key={s.slug}>
          <Link href={`/expertise/${s.slug}`} className="xp-row">
            <span className="xp-beam" aria-hidden="true" />
            <span className="label">{s.number}</span>
            <span className="xp-name display text-[clamp(2rem,4.6vw,4rem)] leading-none">{s.name}</span>
            <span className="max-w-[38ch]">{s.oneLine}</span>
            <span className="xp-arrow justify-self-end text-xl" aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** 02 The firm, on stone. A fixed narrow label column beside a scrolling statement. */
export function FirmSection() {
  const { firm } = home;
  return (
    <section data-ground="stone" className="section" aria-labelledby="home-firm">
      <div className="wrap grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-20">
        <div className="md:sticky md:top-28 md:self-start">
          <p className="label">{firm.label}</p>
          <Beam className="mt-6 max-w-[14rem]" pivot="start" />
        </div>
        <div>
          <RevealText id="home-firm" className="display display-xl max-w-[11ch] italic" text={firm.statement} />
          <Figure slot="home-firm" tone="ivory" sizes="(min-width: 64rem) 66vw, 100vw" className="mt-14" />
          <Reveal className="mt-14 grid max-w-[44rem] gap-6" delay={0.1}>
            {firm.paragraphs.map((p) => (
              <p key={p.needed}>
                <Fill value={p} block />
              </p>
            ))}
            <div className="mt-4">
              <ArrowLink href={firm.link.href}>{firm.link.label}</ArrowLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** 03 Our people, on navy. A tall portrait that bleeds to the edge, with the name aligned to its foot. */
export function PeopleSection() {
  const lead = people[0];
  if (!lead) return null;
  return (
    <section data-ground="navy" aria-labelledby="home-people" className="overflow-hidden">
      <div className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] md:items-end">
        <Wipe className="md:max-h-[58rem]">
          <PortraitSlot name={lead.name} />
        </Wipe>
        <div className="px-[var(--gutter)] py-16 md:py-24 md:pl-20">
          <Reveal>
            <p className="label">{home.people.label}</p>
            <h2 id="home-people" className="display display-lg mt-6">
              {lead.name}
            </h2>
            <p className="mt-4">
              <Fill value={lead.role} />
            </p>
            <p className="mt-8 max-w-[46ch]">
              <Fill value={lead.biography} block />
            </p>
            <div className="mt-8">
              <ArrowLink href={home.people.link.href}>{home.people.link.label}</ArrowLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** A drawn, labelled panel at the portrait's final 4:5 ratio. Never a stock face or a silhouette. */
export function PortraitSlot({ name }: { name: string }) {
  return (
    <div className="portrait-slot">
      <p className="label">Portrait</p>
      <p className="display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] opacity-25" aria-hidden="true">
        {name.split(" ").map((part) => (
          <span key={part} className="block">
            {part}
          </span>
        ))}
      </p>
      <p>
        <Placeholder>portrait to be supplied</Placeholder>
      </p>
    </div>
  );
}

/** 04 Insights, on ivory. Three equal columns, no cards and no images. */
export function InsightsSection() {
  const { insights: copy } = home;
  return (
    <section data-ground="ivory" className="section" aria-labelledby="home-insights">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="label">{copy.label}</p>
            <RevealText id="home-insights" className="display display-lg mt-6 max-w-[16ch]" text={copy.headline} />
          </div>
          <ArrowLink href={copy.link.href}>{copy.link.label}</ArrowLink>
        </Reveal>
        <Stagger as="ul" className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          {insights.slice(0, 3).map((article) => (
            <StaggerItem as="li" key={article.slug} className="border-t border-navy/25 pt-6">
              <p className="label">
                {article.topic} · <Fill value={article.date} />
              </p>
              <h3 className="display display-sm mt-5">
                <Link href={`/insights/${article.slug}`}>
                  <span className="link">{article.title}</span>
                </Link>
              </h3>
              <p className="mt-4">
                <Fill value={article.standfirst} />
              </p>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-12">
          <DraftNote>Proposed titles. Articles are written with and approved by the firm</DraftNote>
        </div>
      </div>
    </section>
  );
}

/** 05 Bloemfontein, on stone. Details in a narrow column, a wide map panel beside it. */
export function LocationSection() {
  const { location } = home;
  const { contact } = site;
  return (
    <section data-ground="stone" className="section" aria-labelledby="home-location">
      <div className="wrap grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
        <Reveal>
          <p className="label">{location.label}</p>
          <h2 id="home-location" className="display display-md mt-6 max-w-[14ch]">
            {location.headline}
          </h2>
          <address className="mt-10 grid gap-5 not-italic">
            <p>
              <span className="label mb-1 block">Address</span>
              <Fill value={contact.streetAddress} />
            </p>
            <p>
              <span className="label mb-1 block">Telephone</span>
              <Fill value={contact.telephone} />
            </p>
            <p>
              <span className="label mb-1 block">Email</span>
              <Fill value={contact.email} />
            </p>
            <p>
              <span className="label mb-1 block">Hours</span>
              <Fill value={contact.officeHours} />
            </p>
          </address>
        </Reveal>
        <MapSlot />
      </div>
    </section>
  );
}

/** A still, labelled panel where the map will load on request once the address is confirmed. */
export function MapSlot() {
  return (
    <div className="map-slot">
      <span className="pin" aria-hidden="true" />
      <p className="mt-16 max-w-[34ch] text-center">
        <Placeholder>map, loaded on request once the street address is confirmed</Placeholder>
      </p>
    </div>
  );
}
