import { site } from "@/content/site";

/** The firm's address, one line each. */
export function AddressLines({ className = "" }: { className?: string }) {
  return (
    <span className={className}>
      {site.contact.addressLines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </span>
  );
}

/** The firm's postal address, one line each. */
export function PostalLines({ className = "" }: { className?: string }) {
  return (
    <span className={className}>
      {site.contact.postalLines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </span>
  );
}

/**
 * The telephone number as a link that dials. The link is the tap target (the
 * stylesheet makes it tall enough for a thumb on a touch screen) and the span
 * inside it carries the underline, so the rule stays under the figures.
 */
export function TelephoneLink({ className = "" }: { className?: string }) {
  const { telephone, telephoneE164 } = site.contact;
  return (
    <a href={`tel:${telephoneE164}`} className={`tap ${className}`}>
      <span className="link">{telephone}</span>
    </a>
  );
}

/** The fax number. It is set as text: nobody dials a fax from a web page. */
export function FaxNumber() {
  return <>{site.contact.fax}</>;
}

/**
 * The contact persons, each with a mobile number that dials. Only the names
 * and numbers the firm supplied are shown; no role is given for either.
 */
export function ContactPersons({ className = "" }: { className?: string }) {
  return (
    <ul className={`contact-persons ${className}`}>
      {site.contact.persons.map((person) => (
        <li key={person.name}>
          <span>{person.name}</span>
          <a href={`tel:${person.mobileE164}`} className="tap" aria-label={`Call ${person.name} on ${person.mobile}`}>
            <span className="link">{person.mobile}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** The email address as a link that opens the visitor's mail program. */
export function EmailLink({ className = "" }: { className?: string }) {
  const { email } = site.contact;
  const at = email.indexOf("@");
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  return (
    <a href={`mailto:${email}`} className={`tap ${className}`}>
      <span className="link [overflow-wrap:anywhere]">
        {local}
        <wbr />@{domain}
      </span>
    </a>
  );
}

/** Opens the address in Google Maps. Nothing is loaded from Google until it is followed. */
export function MapLink({ className = "link-label label", children = "Open in Google Maps" }: { className?: string; children?: string }) {
  return (
    <a href={site.contact.mapHref} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="arrow" aria-hidden="true">
        &#8599;
      </span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
