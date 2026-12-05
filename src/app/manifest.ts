import type { MetadataRoute } from "next";

import { personalInfo } from "@/config/personal-info";
import { siteDescription } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  const { name } = personalInfo;
  return {
    name: name.full,
    short_name: name.display,
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#0b0d10",
    theme_color: "#0b0d10",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
