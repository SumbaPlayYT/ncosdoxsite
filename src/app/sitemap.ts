import type { MetadataRoute } from "next";
import { PRODUCTS, SITE_URL } from "@/config";
import { localePath } from "@/i18n/config";
import { ARTICLES, LANDING_PAGES } from "@/content/pages";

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
    ...LANDING_PAGES.map((page) => ({
      url: `${SITE_URL}/${page.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${SITE_URL}/stati`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...ARTICLES.map((article) => ({
      url: `${SITE_URL}/stati/${article.slug}`,
      lastModified: new Date(article.published),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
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
