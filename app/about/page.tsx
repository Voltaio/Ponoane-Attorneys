import type { Metadata } from "next";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { Clientele } from "@/components/sections/Clientele";
import { FactsLedger } from "@/components/sections/FactsLedger";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { TrackRecord } from "@/components/sections/TrackRecord";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { ArrowLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Plate } from "@/components/ui/Plate";
import { about } from "@/content/about";
import { firm } from "@/content/firm";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...about.meta, path: "/about" });

/**
 * About the Firm, in the order its company profile gives the story: origin,
 * where it practises, the nature of its work, its vision and mission, its
 * achievements and who it acts for.
 */
export default function AboutPage() {
  const { origin, place, work, vision, mission, values } = firm;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />

      <PageHero eyebrow={about.eyebrow} title={about.statement} measure="14ch">
        <Reveal delay={200}>
          <p className="lead mt-8 max-w-[38ch]">{about.standfirst}</p>
        </Reveal>
      </PageHero>

      {/* The origin of the firm */}
      <section data-ground="ivory" aria-labelledby="about-story" className="pb-[clamp(4.5rem,9vw,8.5rem)]">
        <div className="wrap">
          <figure>
            <Plate id="highCourt" ratio="21 / 9" ratioSmall="4 / 3" priority />
          </figure>

          <div className="head mt-[clamp(3.5rem,7vw,6rem)]" data-even="true">
            <div>
              <p className="eyebrow">{about.story.eyebrow}</p>
              <RevealText id="about-story" className="display display-lg mt-6" text={about.story.headline} measure="15ch" />
            </div>
            <Reveal delay={140} className="body max-w-[58ch] md:pt-[2.75rem]">
              <p>{origin.body}</p>
              {place.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <p>{work.body}</p>
              <p className="!mt-6">
                <ArrowLink href="/services">The eight practice areas</ArrowLink>
              </p>
            </Reveal>
          </div>

          <FactsLedger className="mt-[clamp(3rem,6vw,5rem)]" />
        </div>
      </section>

      {/* Vision and mission */}
      <section data-ground="ivory" id="mission" aria-labelledby="about-mission" className="section rule-top">
        <div className="wrap grid gap-[clamp(2.5rem,6vw,5rem)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div data-ground="stone" className="self-start">
            <Plate id="courtroom" ratio="16 / 10" sizes="(min-width: 64rem) 32rem, 100vw" />
            <div className="p-[clamp(1.75rem,3.5vw,2.75rem)]">
              <p className="eyebrow">{vision.label}</p>
              <Reveal delay={100}>
                <blockquote className="quote mt-6">&ldquo;{vision.statement}&rdquo;</blockquote>
              </Reveal>
            </div>
          </div>
          <div>
            <p className="eyebrow">{mission.label}</p>
            <RevealText id="about-mission" className="display display-lg mt-6" text={mission.heading} />
            <ul className="cells mt-10" data-cols="2">
              {mission.items.map((item, i) => (
                <Reveal as="li" key={item.title} delay={(i % 2) * 70}>
                  <h3 className="display display-xs">{item.title}</h3>
                  <p className="small text-quiet mt-2.5 max-w-[40ch]">{item.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <TrackRecord eyebrow={about.record.eyebrow} headline={about.record.headline} line={about.record.line} />

      {/* How the firm renders its service */}
      <section data-ground="ivory" aria-labelledby="about-values" className="section">
        <div className="wrap">
          <SectionHead eyebrow={about.values.eyebrow} title={about.values.headline} id="about-values" measure="18ch" />
          <ul className="cells mt-[clamp(2.5rem,5vw,4rem)]" data-cols="3">
            {values.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 70}>
                <h3 className="display display-sm">{item.title}</h3>
                <p className="small text-quiet mt-3 max-w-[38ch]">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <div className="rule-top">
        <Clientele eyebrow={about.clients.eyebrow} />
      </div>

      <ClosingCall />
    </>
  );
}
