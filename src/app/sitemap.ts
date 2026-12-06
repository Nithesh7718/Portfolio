import type { MetadataRoute } from "next";
import { FLAGSHIP_PROJECTS } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const workRoutes: MetadataRoute.Sitemap = FLAGSHIP_PROJECTS.map((project) => ({
    url: `${siteUrl}${project.route}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...workRoutes,
  ];
}
