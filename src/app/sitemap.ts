import type { MetadataRoute } from "next";
import { PRODUCTS, SITE_URL } from "@/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const productUrls: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${SITE_URL}/catalog/${product.id}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...productUrls,
    {
      url: `${SITE_URL}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/offer`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
