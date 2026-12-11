import type { Metadata } from "next";
import { MapSlot } from "@/components/sections/HomeSections";
import { Figure } from "@/components/ui/Figure";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { Fill } from "@/components/ui/Placeholder";
import { site } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { TopZone } from "@/components/ui/TopZone";

export const metadata: Metadata = pageMetadata({
  title: "Contact Ponoane Attorneys, Bloemfontein",
  description:
    "Send an enquiry to Ponoane Attorneys, Notaries & Conveyancers in Bloemfontein. Tell us briefly what you need and we will tell you how we can help.",
  path: "/contact",
  absoluteTitle: true,
});

/** Contact. No hero: the form is the page. Form on ivory at left, details and map on stone at right. */
export default function ContactPage() {
  const { contact } = site;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])} />
      <div className="relative grid md:min-h-svh md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <TopZone tone="light" />
        <section data-ground="ivory" aria-labelledby="contact-heading">
          <div className="px-[var(--gutter)] pb-20 pt-[calc(var(--header-h)+clamp(3rem,7vw,6rem))] md:pb-28">
            <div className="max-w-[40rem] md:ml-auto md:mr-[clamp(0rem,4vw,4rem)]">
              <p className="label">Contact</p>
              <h1 id="contact-heading" className="display display-lg mt-6 max-w-[12ch]">
                Start with a conversation.
              </h1>
              <p className="mt-6 max-w-[46ch]">Tell us briefly what you need and we will tell you how we can help.</p>
              <div className="mt-12">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </section>

        <aside data-ground="stone" aria-label="Contact details">
          <div className="px-[var(--gutter)] pb-20 pt-16 md:pt-[calc(var(--header-h)+clamp(3rem,7vw,6rem))]">
            <h2 className="label">The office</h2>
            <address className="mt-8 grid gap-6 not-italic">
              <p>
                <span className="label mb-1 block">Address</span>
                <Fill value={contact.streetAddress} />
                <br />
                {site.city}, {site.province}
              </p>
              <p>
                <span className="label mb-1 block">Telephone</span>
                <Fill value={contact.telephone} />
              </p>
              <p>
                <span className="label mb-1 block">Email</span>
                <Fill value={contact.email} />
              </p>
              <p>
                <span className="label mb-1 block">Hours</span>
                <Fill value={contact.officeHours} />
              </p>
            </address>
            <Figure slot="contact-office" tone="ivory" sizes="(min-width: 64rem) 40vw, 100vw" className="mt-12" />
            <div className="mt-6">
              <MapSlot />
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
