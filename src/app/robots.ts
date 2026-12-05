import type { MetadataRoute } from "next";

import { personalInfo } from "@/config/personal-info";

export default function robots(): MetadataRoute.Robots {
  const { url } = personalInfo.site;
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${url}/sitemap.xml`,
    host: url,
  };
}
