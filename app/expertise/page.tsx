import type { Metadata } from "next";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { ExpertiseStage } from "@/components/sections/ExpertiseStage";
import { JsonLd } from "@/components/ui/JsonLd";
import { DraftNote } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { TopZone } from "@/components/ui/TopZone";

export const metadata: Metadata = pageMetadata({
  title: "Legal services in Bloemfontein",
  description:
    "Constitutional law, civil litigation, commercial, banking and insurance law, disciplinary proceedings, labour law, forensic and compliance work, environmental and medico-legal rights, conveyancing and notarial services in Bloemfontein.",
  path: "/expertise",
});

/** Our Expertise: the firm's fields of work as a full-height index on navy, in the order of its company profile, with the beam as pointer. */
export default function ExpertisePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Expertise", path: "/expertise" }])} />
      <div data-ground="navy" className="relative min-h-svh">
        <TopZone tone="dark" />
        <div className="wrap pb-24 pt-[calc(var(--header-h)+clamp(3rem,8vw,7rem))]">
          <Reveal className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
            <div>
              <p className="label">Our expertise</p>
              <RevealText as="h1" className="display display-xl mt-6 max-w-[11ch]" text="From the Bill of Rights to the title deed." />
            </div>
            <p className="max-w-[44ch] md:justify-self-end md:pb-3">
              The firm&rsquo;s work, in the order its own profile sets it out. Choose the field closest to what you
              need. Each page explains the work in plain language and gives the firm&rsquo;s record in it.
            </p>
          </Reveal>
          <ExpertiseStage className="mt-16 md:mt-24" />
          <div className="mt-12">
            <DraftNote />
          </div>
        </div>
      </div>
      <ClosingCall headline="Not sure where your matter fits?" />
    </>
  );
}
