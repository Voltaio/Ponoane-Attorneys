import type { Metadata } from "next";
import { site } from "@/content/site";

/** The live origin comes from the environment. No domain is hard-coded anywhere. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Search engines are asked not to index the site until launch is approved. */
export const indexable = process.env.SITE_INDEXABLE === "true";

export const absolute = (path = "/") => `${siteUrl}${path === "/" ? "" : path}`;

/** Unique title, description, canonical address and share image for one route. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title}, ${site.shortName}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      images: [{ url: "/brand/og-lockup.png", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/brand/og-lockup.png"] },
  };
}

/** Breadcrumb structured data for an interior page. */
export function breadcrumbJsonLd(trail: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}
