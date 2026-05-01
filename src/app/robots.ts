import { MetadataRoute } from "next";
import { SITE_METADATA } from "@/shared/constants/metadata";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_METADATA.url;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/private/", // Example disallowed path
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
