import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { DraftNote } from "@/components/ui/Placeholder";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Scrub } from "@/components/motion/Scrub";
import { RevealText } from "@/components/motion/RevealText";
import { Figure } from "@/components/ui/Figure";
import { about } from "@/content/about";
import { firm } from "@/content/firm";
import { site } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...about.meta, path: "/about" });

const steps = firm.achievements.items;
/** One named timeline for each achievement, so its step on the staircase can follow it. */
const stepTimeline = (i: number) => `--step-${i + 1}`;

/**
 * About the Firm: the firm's own account, from its company profile.
 * The origin in ruled rows; the achievements as a staircase that fills as it
 * is read ("walking up the stairway"); the vision under a rising sun and the
 * mission on champagne ("looking at sunrise"); its clients; and the three
 * words it uses for its service.
 */
export default function AboutPage() {
  const rows = [
    { margin: "Origin", heading: firm.origin.heading, body: [firm.origin.body] },
    { margin: "Bloemfontein", heading: firm.place.heading, body: firm.place.body },
    { margin: "Practice", heading: firm.work.heading, body: [firm.work.body], link: { label: "Our expertise", href: "/expertise" } },
    { margin: "Standing", heading: firm.standing.heading, body: [firm.standing.body, firm.standing.people] },
  ];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />
      <PageHero ground="ivory" label={about.label} ghost={String(site.founded.year)}>
        <RevealText
          as="h1"
          className="display mt-8 max-w-[15ch] text-[clamp(2.5rem,6.6vw,6.5rem)] leading-[1.0] tracking-[-0.02em]"
          text={about.statement}
        />
        <Reveal delay={0.3}>
          <p className="standfirst mt-10 max-w-[40ch]">{about.standfirst}</p>
        </Reveal>
      </PageHero>

      {/* The origin, in ruled rows. On wide screens a detail photograph keeps the reader company in the margin. */}
      <section data-ground="ivory" className="pb-[clamp(5rem,11vw,10rem)]">
        <div className="wrap grid lg:grid-cols-[minmax(0,1fr)_minmax(14rem,20rem)] lg:gap-x-20">
          <div className="lg:col-start-1">
            {rows.map((row) => (
              <Reveal
                as="section"
                rule
                key={row.heading}
                className="grid gap-4 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] md:gap-12 md:py-16"
              >
                <p className="label md:pt-3">{row.margin}</p>
                <div className="max-w-[40rem]">
                  <h2 className="display display-md">{row.heading}</h2>
                  {row.body.map((p) => (
                    <p key={p} className="mt-6">
                      {p}
                    </p>
                  ))}
                  {row.link ? (
                    <div className="mt-6">
                      <ArrowLink href={row.link.href}>{row.link.label}</ArrowLink>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
          <div className="pb-4 pt-4 lg:col-start-2 lg:row-start-1 lg:pt-16">
            <div className="max-w-[18rem] lg:sticky lg:top-28 lg:max-w-none">
              <Figure slot="about-detail" sizes="(min-width: 80rem) 20rem, 18rem" />
            </div>
          </div>
        </div>
      </section>

      <Figure slot="about-architecture" />

      {/* Walking up the stairway. Each achievement is tied to its own step, which fills as the achievement is read. */}
      <section
        data-ground="stone"
        aria-labelledby="stairway"
        className="stair-scene"
        style={{ timelineScope: steps.map((_, i) => stepTimeline(i)).join(", ") } as CSSProperties}
      >
        <div className="stair-visual">
          <div className="stair-head">
            <p className="label">{firm.achievements.label}</p>
            <RevealText id="stairway" className="display display-lg mt-6 max-w-[9ch]" text={firm.achievements.heading} />
          </div>
          <svg viewBox="0 -40 900 940" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
            {steps.map((step, i) => {
              const x = i * 100;
              const top = 900 - (i + 1) * 100;
              return (
                <g key={step.title}>
                  <path className="stair-edge" d={`M${x} ${top + 100}V${top}H${x + 100}`} opacity="0.3" />
                  <g className="stair-step" style={{ animationTimeline: stepTimeline(i) } as CSSProperties}>
                    <rect className="stair-fill" x={x} y={top} width="100.5" height={(i + 1) * 100} />
                    <text className="stair-num" x={x + 50} y={top - 16} textAnchor="middle">
                      {String(i + 1).padStart(2, "0")}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>
        <ol className="stair-list">
          {steps.map((step, i) => (
            <li key={step.title} className="stair-item" style={{ viewTimelineName: stepTimeline(i) } as CSSProperties}>
              <p className="label">
                Step {String(i + 1).padStart(2, "0")} <span className="opacity-60">/ {String(steps.length).padStart(2, "0")}</span>
              </p>
              <h3 className="display mt-5 max-w-[14ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.04] tracking-[-0.015em]">
                {step.title}
              </h3>
              <p className="mt-5 max-w-[42ch] text-lg">{step.body}</p>
              {"confirm" in step ? (
                <div className="mt-4">
                  <DraftNote>For the firm to confirm under the Legal Practice Council&rsquo;s rules on advertising</DraftNote>
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      {/* Looking at sunrise. The vision is read in the sky while the sun comes up; the mission follows in daylight. */}
      <section data-ground="navy" aria-labelledby="vision" className="dawn">
        <div className="dawn-stage">
          <div className="dawn-sky" aria-hidden="true">
            <span className="dawn-ring" />
            <span className="dawn-ring" />
            <span className="dawn-sun" />
          </div>
          <span className="dawn-horizon" aria-hidden="true" />
          <div className="dawn-copy">
            <p className="label">{firm.vision.label}</p>
            <Scrub
              as="h2"
              id="vision"
              className="display mt-8 max-w-[17ch] text-[clamp(1.875rem,4.3vw,4.25rem)] leading-[1.05] tracking-[-0.018em]"
              text={firm.vision.statement}
            />
          </div>
          <div className="dawn-ground">
            <p className="label">Looking at sunrise</p>
            {firm.vision.provisional ? (
              <DraftNote>The profile words this vision as provisional. For the firm to settle</DraftNote>
            ) : null}
          </div>
        </div>
      </section>

      {/* The page's one champagne moment: the mission, in the daylight the sunrise leads to. */}
      <section data-ground="champagne" id="mission" className="section" aria-labelledby="mission-heading">
        <div className="wrap">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
            <div>
              <p className="label">{firm.mission.label}</p>
              <RevealText id="mission-heading" className="display display-xl mt-6 max-w-[9ch]" text={firm.mission.heading} />
            </div>
            <Reveal delay={0.15} className="md:justify-self-end md:pb-3">
              <p className="max-w-[38ch] text-lg">
                Six undertakings, as the firm sets them out. They are why it practises as it does.
              </p>
            </Reveal>
          </div>
          <Stagger as="ol" className="mt-14 grid md:mt-20 md:grid-cols-2 md:gap-x-16">
            {firm.mission.items.map((item, i) => (
              <StaggerItem
                as="li"
                key={item.title}
                className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-4 border-t border-navy/30 py-9 md:py-11"
              >
                <span className="label pt-2">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display display-md max-w-[18ch]">{item.title}</h3>
                  <p className="mt-4 max-w-[46ch]">{item.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="border-t border-navy/30 pt-8">
            <DraftNote>From the firm&rsquo;s company profile, edited for grammar. For the firm&rsquo;s review</DraftNote>
          </div>
        </div>
      </section>

      {/* Who the firm acts for. */}
      <section data-ground="ivory" className="section" aria-labelledby="clients">
        <div className="wrap grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-20">
          <Reveal className="md:sticky md:top-28 md:self-start">
            <p className="label">{firm.clients.label}</p>
            <RevealText id="clients" className="display display-lg mt-6 max-w-[13ch]" text={firm.clients.heading} />
            <p className="mt-8 max-w-[38ch]">{firm.clients.intro}</p>
          </Reveal>
          <div>
            <Stagger as="ul">
              {(site.features.clientNames ? firm.clients.named : firm.clients.kinds).map((client, i) => (
                <StaggerItem
                  as="li"
                  key={client}
                  className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-baseline gap-4 border-t border-navy/25 py-5 last:border-b"
                >
                  <span className="label">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-[clamp(1.375rem,2.3vw,2rem)] leading-[1.12]">{client}</span>
                </StaggerItem>
              ))}
            </Stagger>
            {site.features.clientNames ? (
              <div className="mt-8">
                <DraftNote>
                  Named as the company profile names them. To be published only with each client&rsquo;s consent
                </DraftNote>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* The three words the firm uses for its service, read by scrolling. */}
      <section data-ground="stone" className="section" aria-labelledby="values">
        <div className="wrap">
          <h2 id="values" className="label">
            {firm.values.label}
          </h2>
          <ol className="mt-10">
            {firm.values.items.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-x-12 gap-y-5 border-t border-navy/25 py-10 md:grid-cols-[4rem_minmax(0,1.7fr)_minmax(0,1fr)] md:items-end md:py-14"
              >
                <p className="label md:pb-4">{String(i + 1).padStart(2, "0")}</p>
                <Scrub
                  as="h3"
                  className="display text-[clamp(2.5rem,6.6vw,6.75rem)] leading-[0.95] tracking-[-0.025em]"
                  text={item.title}
                />
                <p className="max-w-[34ch] md:pb-3">{item.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-2 border-t border-navy/25 pt-8">
            <DraftNote>The firm&rsquo;s own words, with a statement from its profile beside each</DraftNote>
          </div>
        </div>
      </section>
      <ClosingCall />
    </>
  );
}
