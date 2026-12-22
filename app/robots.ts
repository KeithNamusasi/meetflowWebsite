import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const isConfigured = Boolean(siteUrl);

  return {
    rules: {
      userAgent: "*",
      allow: isConfigured ? "/" : undefined,
      disallow: isConfigured ? undefined : "/",
    },
    sitemap: siteUrl ? `${siteUrl.replace(/\/$/, "")}/sitemap.xml` : undefined,
  };
}