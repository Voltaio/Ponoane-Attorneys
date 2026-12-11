import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { DraftNote, Fill } from "@/components/ui/Placeholder";
import { privacy } from "@/content/privacy";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { TopZone } from "@/components/ui/TopZone";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy and POPIA notice",
  description:
    "How Ponoane Attorneys, Notaries & Conveyancers handles personal information sent through this website, and your rights under POPIA.",
  path: "/privacy-policy",
});

/** Privacy Policy: a plain reading layout with a contents list. */
export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Privacy policy", path: "/privacy-policy" }])} />
      <div data-ground="ivory" className="relative">
        <TopZone tone="light" />
        <div className="wrap grid gap-12 pb-[clamp(5rem,10vw,9rem)] pt-[calc(var(--header-h)+clamp(4rem,9vw,8rem))] md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] md:gap-20">
          <div className="md:sticky md:top-28 md:self-start">
            <p className="label">Privacy</p>
            <h1 className="display display-lg mt-6 max-w-[12ch]">Privacy policy and POPIA notice</h1>
            <nav aria-label="On this page" className="mt-10">
              <ol className="border-t border-navy/25">
                {privacy.sections.map((s, i) => (
                  <li key={s.id} className="border-b border-navy/25">
                    <a href={`#${s.id}`} className="flex min-h-11 items-center gap-4 py-2">
                      <span className="label w-6">{String(i + 1).padStart(2, "0")}</span>
                      <span className="link">{s.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
          <div className="max-w-[66ch]">
            <p className="label">
              Last updated: <Fill value={privacy.updated} />
            </p>
            <div className="mt-4">
              <DraftNote>Draft, to be reviewed and approved by the firm before launch</DraftNote>
            </div>
            {privacy.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="mt-14">
                <h2 id={`${s.id}-h`} className="display display-sm">
                  {s.heading}
                </h2>
                {s.body.map((p, i) => (
                  <p key={i} className="mt-5">
                    <Fill value={p} block />
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
