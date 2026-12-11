import type { Metadata } from "next";
import { OpeningSequence } from "@/components/hero/OpeningSequence";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { Clientele } from "@/components/sections/Clientele";
import { FactsLedger } from "@/components/sections/FactsLedger";
import { PracticeGrid } from "@/components/sections/PracticeGrid";
import { SectionHead } from "@/components/sections/SectionHead";
import { TrackRecord } from "@/components/sections/TrackRecord";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { ArrowLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Plate } from "@/components/ui/Plate";
import { home } from "@/content/home";
import { people } from "@/content/people";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { legalServiceJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `${site.name}, ${site.city}`,
  description: `${site.legalName}: attorneys, notaries and conveyancers in ${site.city}, ${site.province}, established in ${site.founded.year}. Constitutional law, litigation, labour law, commercial law, property and notarial work.`,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const { intro, about, practice, leadership, record, clients } = home;
  const director = people[0]!;
  return (
    <>
      <JsonLd data={legalServiceJsonLd(services.map((s) => s.name))} />

      <OpeningSequence>
        <div className="hero-intro-inner">
          <p className="eyebrow" data-rule="none" data-k="1">
            {intro.eyebrow}
          </p>
          <h1 className="display display-xl" data-k="2">
            {intro.headlineLines.map((line, i) => (
              <span key={line}>
                {line}
                {i < intro.headlineLines.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
          <p className="caption" data-k="2">
            {intro.legalName}
          </p>
          <span className="hero-intro-rule" data-k="3" aria-hidden="true" />
          <p className="lede" data-k="3">
            {intro.paragraph}
          </p>
          <div className="actions" data-k="4">
            <ArrowLink href={intro.primary.href}>{intro.primary.label}</ArrowLink>
            <ArrowLink href={intro.secondary.href}>{intro.secondary.label}</ArrowLink>
          </div>
        </div>
      </OpeningSequence>

      {/* About the firm */}
      <section data-ground="ivory" aria-labelledby="home-about" className="section">
        <div className="wrap">
          <div className="head" data-even="true">
            <div>
              <p className="eyebrow">{about.eyebrow}</p>
              <RevealText id="home-about" className="display display-lg mt-6" text={about.headline} measure="15ch" />
              <Reveal delay={140}>
                <p className="caption mt-6 max-w-[34ch]">{about.note}</p>
              </Reveal>
            </div>
            <Reveal delay={140} className="md:pt-[2.75rem]">
              <div className="body max-w-[58ch]">
                {about.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <ul className="rule-bottom mt-8 flex flex-wrap gap-x-8 pb-3">
                {about.links.map((link) => (
                  <li key={link.href}>
                    <ArrowLink href={link.href}>{link.label}</ArrowLink>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <figure className="mt-[clamp(3rem,6vw,5rem)]">
            <Plate id="highCourt" ratio="21 / 9" ratioSmall="4 / 3" />
          </figure>

          <FactsLedger className="mt-[clamp(2.5rem,5vw,4rem)]" />
        </div>
      </section>

      {/* Practice areas */}
      <section data-ground="ivory" aria-labelledby="home-practice" className="section rule-top">
        <div className="wrap">
          <SectionHead eyebrow={practice.eyebrow} title={practice.headline} id="home-practice" measure="14ch">
            <p className="text-quiet">{practice.line}</p>
          </SectionHead>
          <PracticeGrid className="mt-[clamp(3rem,6vw,5rem)]" />
        </div>
      </section>

      {/* Leadership. There is no photograph of Mr Ponoane on this site, at his wish. */}
      <section data-ground="stone" aria-labelledby="home-leadership" className="section">
        <div className="wrap grid gap-[clamp(2.5rem,6vw,5.5rem)] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div>
            <p className="eyebrow">{leadership.eyebrow}</p>
            <h2 id="home-leadership" className="display display-lg mt-6 max-w-[12ch]">
              {director.name} <em className="postnominal">BA LLB</em>
            </h2>
            <p className="mt-6 max-w-[38ch]">
              {director.role}, {director.offices.join(", ")}
            </p>
            <ul className="rows mt-10 max-w-[26rem]">
              {director.timeline
                .filter((step) => step.title.startsWith("Admitted"))
                .map((step, i) => (
                  <Reveal as="li" key={step.when} delay={i * 70} className="flex items-baseline justify-between gap-6 py-4">
                    <span className="small">{step.title.replace("Admitted as ", "").replace(/^an? /, "").replace(/^./, (c) => c.toUpperCase())}</span>
                    <span className="display display-xs flex-none">{step.when}</span>
                  </Reveal>
                ))}
            </ul>
          </div>
          <Reveal delay={140} className="md:pt-[3.25rem]">
            <p className="lead max-w-[36ch]">
              {director.summary}
            </p>
            <h3 className="mt-10 text-[0.8125rem] font-medium text-quiet">Right of appearance</h3>
            <ul className="ticks small mt-4 grid gap-x-10 sm:grid-cols-2 [&>li+li]:mt-0 [&>li]:py-1.5">
              {director.appearance.map((court) => (
                <li key={court}>{court}</li>
              ))}
            </ul>
            <div className="mt-8">
              <ArrowLink href={leadership.link.href}>{leadership.link.label}</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      <TrackRecord eyebrow={record.eyebrow} headline={record.headline} line={record.line} limit={6} link={record.link} />

      <Clientele eyebrow={clients.eyebrow} link={clients.link} />

      <ClosingCall />
    </>
  );
}
