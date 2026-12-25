import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://www.srijayasaktiedibileoils.com"
  ).replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/admin/",
          "/_next/",
          "/login",
          "/private/",
          "/dashboard/",
          "/*.json$",
          "/*?*utm_*",
          "/*?*ref=*",
        ],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/_next/", "/login"],
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/_next/", "/login"],
      },
      // Allow AI crawlers to access public content for citation/discovery
      {
        userAgent: ["GPTBot", "ChatGPT-User", "PerplexityBot", "Google-Extended", "ClaudeBot", "anthropic-ai", "Applebot-Extended"],
        allow: ["/", "/blog/", "/products/", "/about-us", "/contact", "/bulk-order", "/salem"],
        disallow: ["/api/", "/admin/", "/login"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
