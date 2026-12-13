import type { MetadataRoute } from "next";
import { getPosts, getProjects, getSiteSettings } from "@/lib/queries";
import { siteUrl } from "@/lib/utils";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, projects, posts] = await Promise.all([
    getSiteSettings(),
    getProjects(),
    getPosts(),
  ]);
  const now = new Date();
  return [
    { url: siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/projects`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/resume`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...projects.map((p) => ({
      url: `${siteUrl}/projects/${p.slug}`,
      lastModified: new Date(p.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...(settings.showBlog
      ? [
          {
            url: `${siteUrl}/blog`,
            lastModified: now,
            changeFrequency: "weekly" as const,
            priority: 0.6,
          },
          ...posts.map((p) => ({
            url: `${siteUrl}/blog/${p.slug}`,
            lastModified: new Date(p.publishedAt),
            changeFrequency: "yearly" as const,
            priority: 0.5,
          })),
        ]
      : []),
  ];
}
