import type { MetadataRoute } from "next";
import { absolute, indexable } from "@/lib/seo";

// Both files are fixed at build time. Saying so lets a static export include them.
export const dynamic = "force-static";

/** Until launch is approved (SITE_INDEXABLE=true), search engines are asked to stay out. */
export default function robots(): MetadataRoute.Robots {
  return indexable
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: absolute("/sitemap.xml") }
    : { rules: { userAgent: "*", disallow: "/" } };
}
