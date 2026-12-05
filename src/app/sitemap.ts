import type { MetadataRoute } from "next";

import { personalInfo } from "@/config/personal-info";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: personalInfo.site.url,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
