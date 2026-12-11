import Image from "next/image";
import Link from "next/link";
import { AddressLines, ContactPersons, EmailLink, PostalLines, TelephoneLink } from "@/components/ui/ContactLines";
import { footerLegal, primaryNav } from "@/content/navigation";
import { services } from "@/content/services";
import { site } from "@/content/site";

/** The footer: the approved lockup on navy, the navigation, the practice areas and the firm's details. */
export function Footer() {
  return (
    <footer data-ground="navy">
      <div className="wrap grid gap-14 py-[clamp(4rem,8vw,6.5rem)] md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-16">
        <div>
          <Link href="/" className="footer-mark block" aria-label={`${site.name}, home`}>
            <Image src="/brand/ponoane-lockup-ivory.png" alt={site.name} width={1380} height={898} sizes="240px" unoptimized className="h-auto w-full" />
          </Link>
          <p className="small text-quiet mt-8 max-w-[34ch]">
            {site.legalName} Attorneys, notaries and conveyancers, established in {site.city} in {site.founded.month} {site.founded.year}.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)_minmax(0,1.3fr)]">
          <nav aria-label="Footer" className="footer-nav">
            <h2 className="eyebrow" data-rule="none">
              Navigation
            </h2>
            <ul className="small mt-4">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <span className="link">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Practice areas" className="footer-nav">
            <h2 className="eyebrow" data-rule="none">
              Practice areas
            </h2>
            <ul className="small mt-4">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>
                    <span className="link">{s.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="eyebrow" data-rule="none">
              {site.city}
            </h2>
            <address className="small mt-5 space-y-3 not-italic">
              <p>
                <AddressLines />
              </p>
              <p>
                <PostalLines />
              </p>
              <p>
                Tel <TelephoneLink />
                <span className="block">Fax {site.contact.fax}</span>
              </p>
              <ContactPersons />
              <p>
                <EmailLink />
              </p>
            </address>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="small footer-nav flex flex-col gap-3 border-t border-ivory/15 py-7 md:flex-row md:items-center md:justify-between md:gap-8">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}
          </p>
          <ul className="flex gap-6">
            {footerLegal.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <span className="link">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
