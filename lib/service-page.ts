import type { Metadata } from "next";
import { getService, type Service } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

/** Looks up a service by slug and narrows it to the page's own device. */
export function serviceFor<D extends Service["device"]>(slug: string, device: D): Extract<Service, { device: D }> {
  const service = getService(slug);
  if (!service || service.device !== device) throw new Error(`Service "${slug}" is not defined with device "${device}"`);
  return service as Extract<Service, { device: D }>;
}

export function serviceMetadata(slug: string): Metadata {
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ ...service.meta, path: `/expertise/${service.slug}` });
}
