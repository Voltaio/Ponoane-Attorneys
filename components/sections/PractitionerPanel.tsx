import Link from "next/link";
import { people } from "@/content/people";
import { primaryCta } from "@/content/navigation";
import type { Service } from "@/content/services";
import { EmailLink, TelephoneLink } from "@/components/ui/ContactLines";
import { ButtonLink } from "@/components/ui/Button";

/**
 * The practitioner who leads a field, beside the brief: his name and offices,
 * the standing and the years of experience that bear on this field (both
 * from the company profile), and the way to reach the firm. There is no
 * photograph, at his wish.
 */
export function PractitionerPanel({ service }: { service: Service }) {
  const person = people[0]!;
  const { standing, years } = service.practitioner;
  return (
    <aside data-ground="navy" className="panel" aria-label="Lead practitioner">
      <p className="eyebrow">Lead practitioner</p>
      <p className="display display-md mt-5">
        <Link href="/our-people">
          <span className="link">{person.name}</span>
        </Link>
      </p>
      <p className="small text-quiet mt-2">
        {person.role} · {person.offices.join(", ")}
      </p>

      <div className="mt-7">
        {standing.map((line) => (
          <p key={line} className="panel-row small">
            {line}
          </p>
        ))}
        {years.length > 0 ? (
          <div className="panel-row">
            <p className="text-[0.8125rem] font-medium text-quiet">Years of experience</p>
            <ul className="mt-2">
              {years.map((item) => (
                <li key={item.field} className="years small !py-2">
                  <span>{item.field}</span>
                  <span className="years-figure">{item.years}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <p className="panel-row small">
          <span className="text-quiet">Forums: </span>
          {service.forums.join(" · ")}
        </p>
      </div>

      <ButtonLink href={primaryCta.href} tone="champagne" className="mt-6 w-full">
        {primaryCta.label}
      </ButtonLink>
      <p className="small mt-5 flex flex-wrap gap-x-5 gap-y-1">
        <span>
          Tel <TelephoneLink />
        </span>
        <EmailLink />
      </p>
    </aside>
  );
}
