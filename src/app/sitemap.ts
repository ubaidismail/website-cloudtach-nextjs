import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";

export const dynamic = "force-dynamic";

const SITE_URL = "https://www.cloudtach.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/solutions`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/real-estate`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/edtech`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/portfolio`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/pricing`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/articles`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const articles = await getArticles(50);
  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => {
    const slug = article.slug || String(article.id);
    const parsedDate = article.published_at ? new Date(article.published_at) : null;
    const lastModified =
      parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate : new Date();

    return {
      url: `${SITE_URL}/articles/${slug}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    };
  });

  return [...staticRoutes, ...articleRoutes];
}
