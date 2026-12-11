import type { Metadata } from "next";
import Image from "next/image";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { PortraitSlot } from "@/components/sections/HomeSections";
import { JsonLd } from "@/components/ui/JsonLd";
import { Fill, Placeholder } from "@/components/ui/Placeholder";
import { Reveal, Wipe } from "@/components/motion/Reveal";
import { otherPractitioners, people, type Person } from "@/content/people";
import { isPending, type Fact } from "@/content/types";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { TopZone } from "@/components/ui/TopZone";

export const metadata: Metadata = pageMetadata({
  title: "Our people",
  description: "The practitioners of Ponoane Attorneys, Notaries & Conveyancers in Bloemfontein.",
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
        <ul className="mt-3 space-y-1">
          {value.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Profile({ person, lead }: { person: Person; lead: boolean }) {
  const Heading = lead ? "h1" : "h2";
  return (
    <article className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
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
      <div className="px-[var(--gutter)] pb-20 pt-14 md:pb-32 md:pl-20 md:pt-28">
        <Reveal className="max-w-[34rem]">
          <p className="label">Our people</p>
          <Heading className="display display-xl mt-6">{person.name}</Heading>
          <p className="mt-5 text-lg">
            <Fill value={person.role} />
          </p>
          <p className="mt-10">
            <Fill value={person.biography} block />
          </p>
          <div className="mt-12">
            <Lines label="Qualifications" value={person.qualifications} />
            <Lines label="Admissions" value={person.admissions} />
            <Lines label="Practice areas" value={person.practiceAreas} />
          </div>
        </Reveal>
      </div>
    </article>
  );
}

/** Our People, on navy. A large portrait beside a narrow biography column, built to grow from one person to several. */
export default function OurPeoplePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Our People", path: "/our-people" }])} />
      <div data-ground="navy" className="relative pt-[var(--header-h)]">
        <TopZone tone="dark" short />
        {people.map((person, i) => (
          <Profile key={person.slug} person={person} lead={i === 0} />
        ))}
        <div className="wrap border-t border-ivory/20 py-12">
          <p className="max-w-[60ch]">
            <Fill value={otherPractitioners} block />
          </p>
        </div>
      </div>
      <ClosingCall />
    </>
  );
}
