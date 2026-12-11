import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { AddressLines, EmailLink, PostalLines, TelephoneLink } from "@/components/ui/ContactLines";
import { privacy } from "@/content/privacy";
import { site } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { TopZone } from "@/components/ui/TopZone";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy and POPIA notice",
  description: `How ${site.legalName} handles personal information sent through this website, and your rights under POPIA.`,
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
            <p className="eyebrow">Privacy</p>
            <h1 className="display display-lg mt-6 max-w-[12ch]">Privacy policy and POPIA notice</h1>
            <nav aria-label="On this page" className="mt-10">
              <ol className="border-t border-navy/20">
                {[...privacy.sections, privacy.contact].map((s) => (
                  <li key={s.id} className="border-b border-navy/20">
                    <a href={`#${s.id}`} className="small flex min-h-11 items-center py-2">
                      <span className="link">{s.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
          <div className="max-w-[66ch]">
            {privacy.sections.map((s, n) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className={n === 0 ? "" : "mt-14"}>
                <h2 id={`${s.id}-h`} className="display display-md">
                  {s.heading}
                </h2>
                {s.body.map((p, i) => (
                  <p key={i} className="mt-5">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            <section id={privacy.contact.id} aria-labelledby={`${privacy.contact.id}-h`} className="mt-14">
              <h2 id={`${privacy.contact.id}-h`} className="display display-md">
                {privacy.contact.heading}
              </h2>
              <p className="mt-5">{privacy.contact.body}</p>
              <address className="rule-top mt-7 grid gap-4 pt-6 not-italic sm:grid-cols-2">
                <p>
                  <span className="block font-medium">{site.legalName}</span>
                  <AddressLines />
                </p>
                <p>
                  <PostalLines />
                  <span className="mt-3 block">
                    Tel <TelephoneLink />
                  </span>
                  <span className="block">
                    <EmailLink />
                  </span>
                </p>
              </address>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
