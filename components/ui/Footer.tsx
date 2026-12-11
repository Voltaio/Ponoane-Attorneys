import Image from "next/image";
import Link from "next/link";
import { footerLegal, primaryNav } from "@/content/navigation";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { Fill } from "./Placeholder";

/** The footer: the approved lockup on navy, navigation, practice areas and contact. */
export function Footer() {
  const { contact, legal } = site;
  return (
    <footer data-ground="navy" className="border-t border-ivory/15">
      <div className="wrap grid gap-14 py-16 md:grid-cols-[1.2fr_2fr] md:py-20">
        <Link href="/" className="block w-[15rem] max-w-full self-start" aria-label={`${site.name}, home`}>
          <Image
            src="/brand/ponoane-lockup-approved.png"
            alt={site.name}
            width={2400}
            height={1620}
            sizes="240px"
            className="h-auto w-full"
          />
        </Link>

        <div className="grid gap-10 sm:grid-cols-3">
          <nav aria-label="Footer">
            <h2 className="label opacity-80">Navigation</h2>
            <ul className="mt-4 space-y-1">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-9 items-center">
                    <span className="link">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Practice areas">
            <h2 className="label opacity-80">Practice areas</h2>
            <ul className="mt-4 space-y-1">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/expertise/${s.slug}`} className="inline-flex min-h-9 items-center">
                    <span className="link">{s.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="label opacity-80">Contact</h2>
            <address className="mt-4 space-y-3 not-italic">
              <p>
                <Fill value={contact.streetAddress} />
                <br />
                {site.city}, {site.province}
              </p>
              <p>
                <Fill value={contact.telephone} />
              </p>
              <p>
                <Fill value={contact.email} />
              </p>
            </address>
          </div>
        </div>
      </div>

      <div className="wrap flex flex-col gap-4 border-t border-ivory/15 py-8 text-sm md:flex-row md:items-center md:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        <p className="max-w-[60ch]">
          <Fill value={legal.registrations} />
        </p>
        <ul className="flex gap-6">
          {footerLegal.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="inline-flex min-h-9 items-center">
                <span className="link">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
