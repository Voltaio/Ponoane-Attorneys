import { MapLink } from "@/components/ui/ContactLines";
import { site } from "@/content/site";

/**
 * The firm's address set large, like the plate beside a door. It stands where
 * a map would: nothing is loaded from a map service, and the link opens the
 * address in Google Maps only when a visitor asks for it.
 */
export function LocationPlate({ className = "" }: { className?: string }) {
  const { contact } = site;
  const number = contact.street.split(" ")[0];
  return (
    <div className={`plate ${className}`}>
      <span className="ghost" aria-hidden="true">
        {number}
      </span>
      <div className="flex items-start justify-between gap-6">
        <p className="label">{contact.building}</p>
        <p className="label text-right">
          {site.city} · {contact.postalCode}
        </p>
      </div>
      <div>
        <p className="plate-street">{contact.street}</p>
        <p className="mt-5 max-w-[36ch]">
          {contact.suite}, {contact.building}, {site.city}, {site.province}.
        </p>
        <div className="mt-8">
          <MapLink />
        </div>
      </div>
    </div>
  );
}
