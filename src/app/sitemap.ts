import type { MetadataRoute } from "next";
import { categoriasMedidas, medidasHref } from "@/lib/site-data";

const siteUrl = "https://www.labalinera.com.co";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...categoriasMedidas.map((c) => ({
      url: `${siteUrl}${medidasHref(c.slug)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
