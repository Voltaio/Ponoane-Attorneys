import type { MetadataRoute } from "next";
import { insights } from "@/content/insights";
import { services } from "@/content/services";
import { absolute } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/expertise",
    ...services.map((s) => `/expertise/${s.slug}`),
    "/our-people",
    "/insights",
    ...insights.map((i) => `/insights/${i.slug}`),
    "/contact",
    "/privacy-policy",
  ];
  return paths.map((path) => ({ url: absolute(path), changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
