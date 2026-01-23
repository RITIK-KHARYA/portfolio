import { MetadataRoute } from "next";
import { SITE_METADATA } from "@/shared/constants/metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${SITE_METADATA.url}/sitemap.xml`,
  };
}
