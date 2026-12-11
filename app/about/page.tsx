import type { Metadata } from "next";
import { Fragment } from "react";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { Beam } from "@/components/ui/Beam";
import { JsonLd } from "@/components/ui/JsonLd";
import { DraftNote, Fill } from "@/components/ui/Placeholder";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Figure } from "@/components/ui/Figure";
import { about } from "@/content/about";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...about.meta, path: "/about" });

/** About the Firm, on ivory. One long statement set large, then the story in a narrow column with margin labels. */
export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />
      <PageHero ground="ivory" label={about.label}>
        <RevealText
          as="h1"
          className="display mt-8 max-w-[18ch] text-[clamp(2.5rem,6.2vw,6rem)] leading-[1.02] tracking-[-0.02em]"
          text={about.statement}
        />
        <div className="mt-10">
          <DraftNote>Proposed statement, for the firm&rsquo;s review</DraftNote>
        </div>
      </PageHero>

      <Figure slot="about-architecture" />

      {/* The story in ruled rows. On wide screens a detail photograph keeps the reader company in the margin. */}
      <section data-ground="ivory" className="py-[clamp(5rem,11vw,10rem)]">
        <div className="wrap grid lg:grid-cols-[minmax(0,1fr)_minmax(14rem,20rem)] lg:gap-x-20">
          {about.sections.map((section, i) => (
            <Fragment key={section.heading}>
              <Reveal
                as="section"
                rule
                className="grid gap-4 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] md:gap-12 md:py-16 lg:col-start-1"
              >
                <p className="label md:pt-3">{section.margin}</p>
                <div className="max-w-[40rem]">
                  <h2 className="display display-md">{section.heading}</h2>
                  {section.body.map((p) => (
                    <p key={p.needed} className="mt-6">
                      <Fill value={p} block />
                    </p>
                  ))}
                </div>
              </Reveal>
              {i === 1 ? (
                <div className="pb-12 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:pb-0 lg:pt-16">
                  <div className="max-w-[18rem] lg:sticky lg:top-28 lg:max-w-none">
                    <Figure slot="about-detail" sizes="(min-width: 80rem) 20rem, 18rem" />
                  </div>
                </div>
              ) : null}
            </Fragment>
          ))}
        </div>
      </section>

      <section data-ground="stone" className="section" aria-labelledby="principles">
        <div className="wrap">
          <h2 id="principles" className="label">
            {about.principles.label}
          </h2>
          <Beam className="mt-6" />
          <Stagger as="ol" className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
            {about.principles.items.map((item, i) => (
              <StaggerItem as="li" key={item.title}>
                <p className="label">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="display display-md mt-4 italic">{item.title}</h3>
                <p className="mt-4 max-w-[36ch]">{item.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-12">
            <DraftNote />
          </div>
        </div>
      </section>
      <ClosingCall />
    </>
  );
}
