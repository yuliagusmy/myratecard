import type { MetadataRoute } from "next";
import { getPublishedUsernamesForSitemap } from "@/lib/rate-card-service";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_APP_URL || "https://myratecard.web.id"
  ).replace(/\/$/, "");

  const now = new Date();
  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/demo`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  const publishedCreators = await getPublishedUsernamesForSitemap();
  const creatorEntries: MetadataRoute.Sitemap = publishedCreators.map((row) => ({
    url: `${baseUrl}/${row.username}`,
    lastModified: row.updatedAt,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticEntries, ...creatorEntries];
}
