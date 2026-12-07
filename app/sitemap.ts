import type { MetadataRoute } from "next";
import { site } from "@/components/site";

export const dynamic = "force-static";

const pages: [string, number][] = [
  ["/", 1],
  ["/chief-of-staff/", 0.9],
  ["/confidentialite/", 0.2],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, priority]) => ({ url: `${site.url}${path}`, lastModified: new Date(), priority }));
}
