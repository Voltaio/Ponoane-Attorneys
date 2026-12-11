import type { Metadata } from "next";
import { LocationPlate } from "@/components/sections/LocationPlate";
import { AddressLines, EmailLink, PostalLines, TelephoneLink } from "@/components/ui/ContactLines";
import { Figure } from "@/components/ui/Figure";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { services } from "@/content/services";
import { Fill } from "@/components/ui/Placeholder";
import { site } from "@/content/site";
import { breadcrumbJsonLd, legalServiceJsonLd, pageMetadata } from "@/lib/seo";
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
      <JsonLd data={legalServiceJsonLd(services.map((s) => s.name))} />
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
            <address className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 not-italic">
              <p className="col-span-2">
                <span className="label mb-1 block">Address</span>
                <AddressLines />
              </p>
              <p>
                <span className="label mb-1 block">Telephone</span>
                <TelephoneLink />
              </p>
              <p>
                <span className="label mb-1 block">Fax</span>
                {contact.fax}
              </p>
              <p className="col-span-2">
                <span className="label mb-1 block">Email</span>
                <EmailLink />
              </p>
              <p>
                <span className="label mb-1 block">Post</span>
                <PostalLines />
              </p>
              <p>
                <span className="label mb-1 block">Ask for</span>
                {contact.person}
              </p>
              <p className="col-span-2">
                <span className="label mb-1 block">Hours</span>
                <Fill value={contact.officeHours} />
              </p>
            </address>
            <LocationPlate className="mt-12" />
            <Figure slot="contact-office" tone="ivory" sizes="(min-width: 64rem) 40vw, 100vw" className="mt-6" />
          </div>
        </aside>
      </div>
    </>
  );
}
