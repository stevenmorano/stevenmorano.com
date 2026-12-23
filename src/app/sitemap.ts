import type { MetadataRoute } from "next";
import { portfolioItems } from "@/data/portfolio";

const baseUrl = "https://www.stevenmorano.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-22");

  const projectRoutes: MetadataRoute.Sitemap = portfolioItems.map((item) => ({
    url: `${baseUrl}/portfolio/${item.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: item.featured ? 0.85 : 0.75,
  }));

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...projectRoutes,
  ];
}
