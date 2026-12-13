import { AREAS } from "@/lib/enquiry/schema";
import { siteUrl } from "@/lib/seo";
import { site } from "@/content/site";

/**
 * Settings for public/enquiry.php, written into the static export as
 * out/enquiry-config.json so that the PHP handler and the site share one
 * source: the firm's inbox (already published on the Contact page), the
 * sender address on the site's own domain, and the areas the form offers.
 * public/.htaccess refuses web requests for this file; only the handler reads it.
 */
export const dynamic = "force-static";

export function GET() {
  const host = new URL(siteUrl).hostname;
  return Response.json({
    to: site.contact.email,
    from: `website@${host}`,
    fromName: `${site.legalName} website`,
    origin: siteUrl,
    areas: Object.fromEntries(AREAS.map((a) => [a.value, a.label])),
  });
}
