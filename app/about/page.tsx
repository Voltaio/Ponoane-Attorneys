import type { Metadata } from "next";
import { ClosingCall } from "@/components/sections/ClosingCall";
import { PageHero } from "@/components/sections/PageHero";
import { Beam } from "@/components/ui/Beam";
import { JsonLd } from "@/components/ui/JsonLd";
import { DraftNote, Fill } from "@/components/ui/Placeholder";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { about } from "@/content/about";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...about.meta, path: "/about" });

/** About the Firm, on ivory. One long statement set large, then the story in a narrow column with margin labels. */
export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />
      <PageHero ground="ivory" label={about.label}>
        <h1 className="display mt-8 max-w-[18ch] text-[clamp(2.5rem,6.2vw,6rem)] leading-[1.02] tracking-[-0.02em]">
          {about.statement}
        </h1>
        <div className="mt-10">
          <DraftNote>Proposed statement, for the firm&rsquo;s review</DraftNote>
        </div>
      </PageHero>

      <section data-ground="ivory" className="pb-[clamp(5rem,11vw,10rem)]">
        <div className="wrap">
          {about.sections.map((section) => (
            <Reveal
              as="section"
              key={section.heading}
              className="grid gap-4 border-t border-navy/25 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,0.6fr)] md:gap-12 md:py-16"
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
