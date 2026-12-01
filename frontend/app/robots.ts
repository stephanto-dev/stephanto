import type { MetadataRoute } from "next";
import { blogStudioPath, siteUrl } from "@/sanity/blog-config";

export default function robots(): MetadataRoute.Robots {
  const publicRules = { allow: "/", disallow: [blogStudioPath, "/api/"] };
  return {
    rules: [
      { userAgent: "*", ...publicRules },
      { userAgent: "OAI-SearchBot", ...publicRules },
    ],
    sitemap: new URL("/sitemap.xml", siteUrl).href,
  };
}
