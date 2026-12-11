import type { MetadataRoute } from "next";
import { insights } from "@/content/insights";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { absolute } from "@/lib/seo";

// Both files are fixed at build time. Saying so lets a static export include them.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/expertise",
    ...services.map((s) => `/expertise/${s.slug}`),
    "/our-people",
    ...(site.features.insights ? ["/insights", ...insights.map((i) => `/insights/${i.slug}`)] : []),
    "/contact",
    "/privacy-policy",
  ];
  return paths.map((path) => ({ url: absolute(path), changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
