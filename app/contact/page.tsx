import type { Metadata } from "next";
import { AddressLines, ContactPersons, EmailLink, MapLink, PostalLines, TelephoneLink } from "@/components/ui/ContactLines";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { Plate } from "@/components/ui/Plate";
import { TopZone } from "@/components/ui/TopZone";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { breadcrumbJsonLd, legalServiceJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `Contact ${site.legalName}, Bloemfontein`,
  description: `Contact ${site.legalName} at Library House, 44 West Burger Street, Bloemfontein. Telephone ${site.contact.telephone}, or send an enquiry and we will tell you how we can help.`,
  path: "/contact",
  absoluteTitle: true,
});

/** Contact: the firm's details at the left, the enquiry form in a stone panel at the right. */
export default function ContactPage() {
  const { contact } = site;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])} />
      <JsonLd data={legalServiceJsonLd(services.map((s) => s.name))} />

      <div data-ground="ivory" className="relative">
        <TopZone tone="light" />
        <div className="wrap mast grid gap-[clamp(3rem,6vw,5.5rem)] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <section aria-labelledby="contact-heading">
            <p className="eyebrow">Contact</p>
            <RevealText as="h1" id="contact-heading" className="display display-xl mt-7" text="Start a conversation." measure="10ch" />
            <Reveal delay={150}>
              <p className="mt-7 max-w-[44ch]">
                Visit the office in central {site.city}, telephone, or write. Tell us briefly what you need, and we will tell you how we can help.
              </p>
            </Reveal>

            <div className="mt-10">
              <Plate id="contactDesk" ratio="16 / 10" sizes="(min-width: 64rem) 34rem, 100vw" priority />
            </div>

            <dl className="contact-list small mt-10">
              <div>
                <dt>Office</dt>
                <dd>
                  <span className="block font-medium">{site.legalName}</span>
                  <AddressLines />
                  <MapLink className="link-label mt-1 !min-h-9 text-[0.8125rem] font-medium" />
                </dd>
              </div>
              <div>
                <dt>Postal address</dt>
                <dd>
                  <PostalLines />
                </dd>
              </div>
              <div>
                <dt>Direct enquiries</dt>
                <dd>
                  <span className="contact-pair">
                    <span>Telephone</span>
                    <TelephoneLink />
                  </span>
                  <span className="contact-pair">
                    <span>Fax</span>
                    <span>{contact.fax}</span>
                  </span>
                </dd>
              </div>
              <div>
                <dt>Contact persons</dt>
                <dd>
                  <ContactPersons />
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <EmailLink />
                </dd>
              </div>
            </dl>
          </section>

          <section data-ground="stone" aria-labelledby="enquiry-heading" className="self-start p-[clamp(1.5rem,4vw,3rem)]">
            <h2 id="enquiry-heading" className="display display-md">
              Send an enquiry
            </h2>
            <p className="small text-quiet mt-3 max-w-[50ch]">
              For individuals, companies, public bodies and correspondent attorneys. A few sentences are enough to begin.
            </p>
            <div className="rule-top mt-7 pt-8">
              <EnquiryForm />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
