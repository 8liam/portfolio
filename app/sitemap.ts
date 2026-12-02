import type { MetadataRoute } from "next";

import { SITEMAP_CONFIG as config } from "@/src/lib/seo/sitemap.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return config.entries.map((entry) => ({ ...entry, lastModified }));
}
