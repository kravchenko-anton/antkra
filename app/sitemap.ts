import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: "https://anton-kravchenko.com",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://anton-kravchenko.com/llms.txt",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
