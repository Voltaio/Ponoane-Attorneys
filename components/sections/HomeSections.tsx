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
import { AddressLines, EmailLink, TelephoneLink } from "@/components/ui/ContactLines";

/** 01 Expertise, on ivory. The four names beside a stage that answers the pointer and the keyboard. */
export function ExpertiseIndex() {
  const { expertise } = home;
  return (
    <section data-ground="ivory" className="section" aria-labelledby="home-expertise">
      <span className="ghost right-[-0.04em] top-[0.08em]" aria-hidden="true">
        01
      </span>
      <div className="wrap">
        <Reveal className="max-w-[60rem]">
          <p className="label">{expertise.label}</p>
          <RevealText id="home-expertise" className="display display-lg mt-6 max-w-[18ch]" text={expertise.headline} />
        </Reveal>
        <ExpertiseStage className="mt-16 md:mt-24" />
      </div>
    </section>
  );
}

/**
 * 02 The firm, on stone. A scene, not a block: the photograph is held in place
 * and slowly pushed in on while the statement and the firm's words move past it.
 */
export function FirmSection() {
  const { firm } = home;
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
          className="display display-xl mt-[clamp(3.5rem,16vh,11rem)] max-w-[9ch] italic"
          text={firm.statement}
        />
        <Reveal className="mt-[clamp(3.5rem,18vh,12rem)] grid max-w-[40rem] gap-6" delay={0.1}>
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
      <span className="ghost right-[-0.04em] top-[0.08em]" aria-hidden="true">
        04
      </span>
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
          <address className="mt-10 grid gap-5 not-italic">
            <p>
              <span className="label mb-1 block">Address</span>
              <AddressLines />
            </p>
            <p>
              <span className="label mb-1 block">Telephone</span>
              <TelephoneLink />
            </p>
            <p>
              <span className="label mb-1 block">Email</span>
              <EmailLink />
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
