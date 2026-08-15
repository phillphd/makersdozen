import type { MetadataRoute } from "next";
import { getAllInterviews } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const interviews = getAllInterviews();

  return [
    {
      url: SITE_URL,
      lastModified: new Date(`${interviews[0].date}T08:00:00Z`),
      changeFrequency: "daily",
      priority: 1,
    },
    ...interviews.map((i) => ({
      url: `${SITE_URL}/interviews/${i.slug}`,
      lastModified: new Date(`${i.date}T08:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
