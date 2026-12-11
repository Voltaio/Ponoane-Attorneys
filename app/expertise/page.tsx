import type { Metadata } from "next";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { ExpertiseStage } from "@/components/sections/ExpertiseStage";
import { JsonLd } from "@/components/ui/JsonLd";
import { DraftNote, Fill } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { additionalServices } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { TopZone } from "@/components/ui/TopZone";

export const metadata: Metadata = pageMetadata({
  title: "Legal services in Bloemfontein",
  description:
    "Conveyancing, notarial services, litigation and labour law from a law firm in Bloemfontein. Find the service you need.",
  path: "/expertise",
});

/** Our Expertise: the four services as a full-height index on navy, with the beam as pointer. */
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
              <h1 className="display display-lg mt-6 max-w-[14ch]">Four areas of law, practised with care.</h1>
            </div>
            <p className="max-w-[44ch] md:justify-self-end">
              Choose the area closest to what you need. Each page explains the work in plain language and what to
              expect from us.
            </p>
          </Reveal>
          <ExpertiseStage className="mt-16 md:mt-24" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <p className="max-w-[52ch]">
              <Fill value={additionalServices} block />
            </p>
            <div className="md:justify-self-end">
              <DraftNote />
            </div>
          </div>
        </div>
      </div>
      <ClosingCall headline="Not sure where your matter fits?" />
    </>
  );
}
