import type { MetadataRoute } from "next";
import { absolute, indexable } from "@/lib/seo";

/** Until launch is approved (SITE_INDEXABLE=true), search engines are asked to stay out. */
export default function robots(): MetadataRoute.Robots {
  return indexable
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: absolute("/sitemap.xml") }
    : { rules: { userAgent: "*", disallow: "/" } };
}
