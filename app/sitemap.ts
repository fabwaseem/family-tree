import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/seo/config";
import { publicRoutes } from "@/lib/seo/pages";

const ogImageUrl = `${siteConfig.url}${siteConfig.defaultOgImage}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: route.path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    images: route.path === "/" ? [ogImageUrl] : undefined,
  }));
}
