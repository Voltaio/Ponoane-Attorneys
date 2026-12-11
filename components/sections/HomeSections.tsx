import Link from "next/link";
import { home } from "@/content/home";
import { insights } from "@/content/insights";
import { people } from "@/content/people";
import { site } from "@/content/site";
import { Beam } from "@/components/ui/Beam";
import { ArrowLink } from "@/components/ui/Button";
import { DraftNote, Fill, Placeholder } from "@/components/ui/Placeholder";
import { Reveal, Stagger, StaggerItem, Wipe } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Figure } from "@/components/ui/Figure";
import Image from "next/image";
import type { CSSProperties } from "react";
import { imagery } from "@/content/imagery";
import { isPending } from "@/content/types";
import { Scrub } from "@/components/motion/Scrub";
import { ExpertiseStage } from "@/components/sections/ExpertiseStage";
import { LocationPlate } from "@/components/sections/LocationPlate";
import { AddressLines, EmailLink, PostalLines, TelephoneLink } from "@/components/ui/ContactLines";
import { CountUp } from "@/components/motion/CountUp";
import { firm as story } from "@/content/firm";

/**
 * The firm in figures, on navy: the first thing after the opening sequence.
 * Every figure is one the company profile states.
 */
export function FiguresBand() {
  const { figures } = home;
  return (
    <section data-ground="navy" className="section" aria-labelledby="home-figures">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-end md:gap-20">
          <Reveal>
            <p className="label">{figures.label}</p>
            <RevealText id="home-figures" className="display display-xl mt-6 max-w-[11ch]" text={figures.headline} />
          </Reveal>
          <Reveal delay={0.15} className="md:pb-3">
            <p className="max-w-[40ch] text-lg">{figures.line}</p>
            <div className="mt-6">
              <ArrowLink href={figures.link.href}>{figures.link.label}</ArrowLink>
            </div>
          </Reveal>
        </div>
        <Stagger as="ul" className="figures mt-16 md:mt-24">
          {story.figures.map((figure) => (
            <StaggerItem as="li" key={figure.label} className="figure-cell">
              <span className="figure-num">
                <CountUp value={figure.value} suffix={figure.suffix} count={figure.count} />
              </span>
              <span className="label mt-5 block">{figure.label}</span>
              <span className="text-quiet mt-2 block max-w-[24ch] text-[0.9375rem] leading-snug">{figure.note}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** 01 Expertise, on ivory. The practice areas beside a stage that follows the reader down the list. */
export function ExpertiseIndex() {
  const { expertise } = home;
  return (
    <section data-ground="ivory" className="section" aria-labelledby="home-expertise">
      <span className="ghost right-[-0.04em] top-[0.08em]" aria-hidden="true">
        01
      </span>
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-end md:gap-20">
          <Reveal>
            <p className="label">{expertise.label}</p>
            <RevealText id="home-expertise" className="display display-lg mt-6 max-w-[16ch]" text={expertise.headline} />
          </Reveal>
          <Reveal delay={0.12}>
            <p className="max-w-[42ch]">{expertise.line}</p>
          </Reveal>
        </div>
        <ExpertiseStage className="mt-14 md:mt-20" />
      </div>
    </section>
  );
}

/**
 * 02 The firm, on stone. A scene, not a block: the photograph is held in place
 * and slowly pushed in on while the statement and the firm's words move past it.
 */
export function FirmSection() {
  const firm = home.firm;
  const photo = imagery["home-firm"].photo;
  return (
    <section data-ground="stone" aria-labelledby="home-firm" className="pin-scene">
      <div className="pin-visual" style={{ "--push-x": "46%", "--push-y": "58%" } as CSSProperties}>
        {isPending(photo) ? (
          <Figure slot="home-firm" tone="ivory" className="!absolute inset-0 !h-full !aspect-auto" />
        ) : (
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 64rem) 48vw, 100vw"
            style={{ objectPosition: "46% 50%" }}
          />
        )}
      </div>
      <div className="pin-copy relative">
        <span className="ghost right-[-0.05em] top-[14vh]" aria-hidden="true">
          02
        </span>
        <p className="label">{firm.label}</p>
        <Beam className="mt-6 max-w-[14rem]" pivot="start" />
        <Scrub
          as="h2"
          id="home-firm"
          className="display mt-[clamp(3.5rem,16vh,11rem)] max-w-[11ch] text-[clamp(2.5rem,5.2vw,5rem)] leading-[1.02] tracking-[-0.02em] italic"
          text={firm.statement}
        />
        <Reveal className="mt-[clamp(3.5rem,18vh,12rem)] grid max-w-[40rem] gap-6" delay={0.1}>
          {firm.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="mt-4">
            <ArrowLink href={firm.link.href}>{firm.link.label}</ArrowLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** 03 Our people, on navy. A tall portrait that bleeds to the edge, with the name aligned to its foot. */
export function PeopleSection() {
  const lead = people[0];
  if (!lead) return null;
  return (
    <section data-ground="navy" aria-labelledby="home-people" className="scene-clip overflow-hidden">
      <span className="ghost right-[-0.05em] top-[0.1em]" aria-hidden="true">
        03
      </span>
      <div className="scene-depth grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] md:items-end">
        <Wipe className="md:max-h-[58rem]">
          <PortraitSlot name={lead.name} />
        </Wipe>
        <div className="px-[var(--gutter)] py-16 md:py-24 md:pl-20">
          <Reveal>
            <p className="label">{home.people.label}</p>
            <h2 id="home-people" className="display display-lg mt-6 max-w-[12ch]">
              {lead.name}
            </h2>
            <p className="label mt-6">
              <Fill value={lead.role} /> · {lead.offices.join(", ")}
            </p>
            <p className="mt-8 max-w-[46ch] text-lg">
              <Fill value={lead.summary} block />
            </p>
            <ul className="mt-10 grid max-w-[34rem] grid-cols-3 border-t border-ivory/25">
              {[
                ["1999", "Attorney"],
                ["2000", "Conveyancer"],
                ["2004", "Notary Public"],
              ].map(([year, office]) => (
                <li key={year} className="border-ivory/25 py-5 pr-4 [&+li]:border-l [&+li]:pl-4 md:[&+li]:pl-6">
                  <span className="display block text-[clamp(1.75rem,3vw,2.5rem)] leading-none">{year}</span>
                  <span className="label mt-3 block">{office}</span>
                </li>
              ))}
            </ul>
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
      <p className="display text-[clamp(2.5rem,6.4vw,5rem)] leading-[0.95] opacity-25" aria-hidden="true">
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

/**
 * 04 The firm's vision, on ivory. One sentence, read by scrolling, over a
 * sunrise drawn in line: the profile heads its mission "looking at sunrise".
 */
export function VisionSection() {
  const { vision } = story;
  return (
    <section data-ground="ivory" className="section overflow-hidden" aria-labelledby="home-vision">
      <span className="arcs" aria-hidden="true">
        <span style={{ "--w": "30%" } as CSSProperties} />
        <span style={{ "--w": "58%" } as CSSProperties} />
        <span style={{ "--w": "90%" } as CSSProperties} />
      </span>
      <div className="wrap pb-[clamp(6rem,14vw,12rem)] text-center">
        <p className="label">{home.vision.label}</p>
        <Scrub
          as="h2"
          id="home-vision"
          className="display mx-auto mt-10 max-w-[19ch] text-[clamp(2.125rem,5.4vw,5.25rem)] leading-[1.03] tracking-[-0.02em]"
          text={vision.statement}
        />
        <Reveal className="mt-12" delay={0.1}>
          <ArrowLink href={home.vision.link.href}>{home.vision.link.label}</ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}

/** Insights, on ivory. Three equal columns, no cards and no images. Shown only while the section is switched on. */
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
            <StaggerItem as="li" key={article.slug} className="insight-col border-t border-navy/25 pt-6">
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

/** 05 Bloemfontein, on stone. The details in a narrow column beside the address set large on a navy plate. */
export function LocationSection() {
  const { location } = home;
  const { contact } = site;
  return (
    <section data-ground="stone" className="section" aria-labelledby="home-location">
      <div className="wrap grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] md:gap-16">
        <Reveal>
          <p className="label">{location.label}</p>
          <RevealText id="home-location" className="display display-md mt-6 max-w-[14ch]" text={location.headline} />
          <p className="mt-6 max-w-[34ch]">{location.line}</p>
          <address className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 not-italic">
            <p className="col-span-2">
              <span className="label mb-1 block">Address</span>
              <AddressLines />
            </p>
            <p>
              <span className="label mb-1 block">Telephone</span>
              <TelephoneLink />
            </p>
            <p>
              <span className="label mb-1 block">Fax</span>
              {contact.fax}
            </p>
            <p className="col-span-2">
              <span className="label mb-1 block">Email</span>
              <EmailLink />
            </p>
            <p>
              <span className="label mb-1 block">Post</span>
              <PostalLines />
            </p>
            <p>
              <span className="label mb-1 block">Hours</span>
              <Fill value={contact.officeHours} />
            </p>
          </address>
        </Reveal>
        <Wipe>
          <LocationPlate />
        </Wipe>
      </div>
    </section>
  );
}
