import { MetadataRoute } from "next";
import { SITE_METADATA } from "@/shared/constants/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_METADATA.url;

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    // Add more static or dynamic routes here as the app grows
  ];
}
