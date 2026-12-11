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

/** The telephone number as a link that dials. */
export function TelephoneLink({ className = "link" }: { className?: string }) {
  const { telephone, telephoneE164 } = site.contact;
  return (
    <a href={`tel:${telephoneE164}`} className={className}>
      {telephone}
    </a>
  );
}

/** The email address as a link that opens the visitor's mail program. */
export function EmailLink({ className = "link" }: { className?: string }) {
  const { email } = site.contact;
  const at = email.indexOf("@");
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  return (
    <a href={`mailto:${email}`} className={`${className} [overflow-wrap:anywhere]`}>
      {local}
      <wbr />@{domain}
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
