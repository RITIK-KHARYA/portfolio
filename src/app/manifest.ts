import { MetadataRoute } from "next";
import { SITE_METADATA, getSiteDescription } from "@/shared/constants/metadata";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_METADATA.title,
    short_name: "Ritik",
    description: getSiteDescription(),
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: SITE_METADATA.ogImage,
        sizes: `${SITE_METADATA.ogImageWidth}x${SITE_METADATA.ogImageHeight}`,
        type: "image/png",
      },
    ],
  };
}