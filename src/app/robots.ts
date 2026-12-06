import type { MetadataRoute } from "next";
import { SITE_URL } from "./_components/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/security"],
      },
      // AI retrieval/search crawlers — eligible to surface and cite this
      // site in answer engines (ChatGPT Search, Perplexity, Copilot).
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Perplexity-User",
          "Claude-SearchBot",
          "Claude-User",
          "ClaudeBot",
          "GPTBot",
          "Google-Extended",
          "Applebot-Extended",
          "Bingbot",
        ],
        allow: "/",
        disallow: ["/api/", "/security"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
