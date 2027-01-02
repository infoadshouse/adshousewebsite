import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

// Indexing is operational, not a crawl hack.
// 1. Homepage canonical + sitemap loc are https://www.adshouse.in/ (trailing slash)
//    so they match the GSC URL-prefix property and URL Inspection.
// 2. Apex adshouse.in 308s to www.
// 3. Google Search Console: Sitemaps → submit https://www.adshouse.in/sitemap.xml
//    then URL Inspection on https://www.adshouse.in/. Recrawl is days to weeks.
// 4. Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in production so the meta token appears.
// 5. No IndexNow / spam pings. Backlinks and Google Business Profile are off-site.
// 6. AI crawlers are named and allowed. A named group ignores User-Agent: *, so
//    the same private-path disallows are repeated on that group.

const DISALLOW = ["/api/", "/dashboard/", "/marketplace/login", "/marketplace/register"];

// Training, search, user-fetch, and control tokens used by AI agents.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "OAI-AdsBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "Google-Extended",
  "GoogleOther",
  "Google-CloudVertexBot",
  "Google-Agent",
  "PerplexityBot",
  "Perplexity-User",
  "GrokBot",
  "xAI-SearchBot",
  "xAI-Bot",
  "Grok-User",
  "meta-externalagent",
  "meta-webindexer",
  "meta-externalfetcher",
  "FacebookBot",
  "Applebot",
  "Applebot-Extended",
  "Amazonbot",
  "Amzn-SearchBot",
  "Amzn-User",
  "MistralAI-User",
  "MistralAI-Index",
  "MistralAI-Training",
  "CCBot",
  "Bytespider",
  "DeepSeekBot",
  "DuckAssistBot",
  "YouBot",
  "cohere-ai",
  "Diffbot",
  "AI2Bot",
  "ExaSearchBot",
  "ExaUser",
] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW,
      },
      {
        userAgent: [...AI_CRAWLERS],
        allow: "/",
        disallow: DISALLOW,
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    // Host is a hostname only (no protocol or trailing slash).
    host: new URL(siteConfig.url).host,
  };
}
