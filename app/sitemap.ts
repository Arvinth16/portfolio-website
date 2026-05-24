import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://arvinthsrinivas.me",
      lastModified: new Date("2026-05-24"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
