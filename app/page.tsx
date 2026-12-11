import type { Metadata } from "next";
import { OpeningSequence } from "@/components/hero/OpeningSequence";
import {
  ExpertiseIndex,
  FiguresBand,
  FirmSection,
  InsightsSection,
  LocationSection,
  PeopleSection,
  VisionSection,
} from "@/components/sections/HomeSections";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { ButtonLink } from "@/components/ui/Button";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { legalServiceJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { services } from "@/content/services";

export const metadata: Metadata = pageMetadata({
  title: `${site.name}, ${site.city}`,
  description: `Attorneys, notaries and conveyancers in ${site.city}, ${site.province}, established in ${site.founded.year}. Constitutional law, litigation, labour law, commercial law, property and notarial work.`,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const { intro } = home;
  return (
    <>
      <JsonLd data={legalServiceJsonLd(services.map((s) => s.name))} />
      <OpeningSequence>
        <div className="hero-intro-grid">
          <div>
            <p className="label" data-k="1">
              {intro.label}
            </p>
            <h1 className="display display-xl" data-k="2">
              {intro.headline}
            </h1>
          </div>
          <div>
            <p className="lede" data-k="3">
              {intro.paragraph}
            </p>
            <div className="actions" data-k="4">
              <ButtonLink href={intro.primary.href} tone="on-champagne">
                {intro.primary.label}
              </ButtonLink>
              <ButtonLink href={intro.secondary.href} tone="on-champagne" variant="outline">
                {intro.secondary.label}
              </ButtonLink>
            </div>
          </div>
        </div>
        <span className="beam hero-beam" aria-hidden="true" />
      </OpeningSequence>
      <FiguresBand />
      <ExpertiseIndex />
      <FirmSection />
      <PeopleSection />
      <VisionSection />
      {site.features.insights ? <InsightsSection /> : null}
      <LocationSection />
      <ClosingCall />
    </>
  );
}
