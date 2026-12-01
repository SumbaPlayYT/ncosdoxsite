import type { MetadataRoute } from "next";
import { PRODUCTS, SITE_URL } from "@/config";
import { localePath } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  /** One entry per language, each pointing at its translations. */
  const bilingual = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
  ): MetadataRoute.Sitemap => {
    const languages = {
      ru: `${SITE_URL}${path === "/" ? "" : path}`,
      kk: `${SITE_URL}${localePath("kk", path)}`,
    };
    return [languages.ru, languages.kk].map((url) => ({
      url,
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  };

  return [
    ...bilingual("/", 1, "weekly"),
    ...PRODUCTS.flatMap((product) => bilingual(`/catalog/${product.id}`, 0.8, "weekly")),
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
