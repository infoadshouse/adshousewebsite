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
// 6. Named crawlers ignore User-Agent: *, so every named group repeats the same
//    private-path disallows. AdsBot-Google and Mediapartners-Google also ignore *.

const DISALLOW = ["/api/", "/dashboard/", "/marketplace/login", "/marketplace/register"];

// Search, ads, and inspection crawlers. Bingbot also feeds Microsoft Copilot.
const SEARCH_CRAWLERS = [
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-Video",
  "Googlebot-News",
  "Google-InspectionTool",
  "GoogleOther",
  "GoogleOther-Image",
  "GoogleOther-Video",
  "Storebot-Google",
  "AdsBot-Google",
  "AdsBot-Google-Mobile",
  "Mediapartners-Google",
  "bingbot",
  "Bingbot",
  "msnbot",
  "adidxbot",
  "AdIdxBot",
  "BingPreview",
  "MicrosoftPreview",
  "BingVideoPreview",
  "Slurp",
  "DuckDuckBot",
  "DuckDuckGo-Favicons-Bot",
  "Yandex",
  "YandexBot",
  "YandexImages",
  "YandexVideo",
  "YandexMobileBot",
  "YandexDirect",
  "Baiduspider",
  "Baiduspider-image",
  "Baiduspider-video",
  "Baiduspider-news",
  "Sogou",
  "Sogou web spider",
  "Sosospider",
  "360Spider",
  "HaosouSpider",
  "YisouSpider",
  "SeznamBot",
  "PetalBot",
  "Qwantify",
  "MojeekBot",
  "Applebot",
  "Applebot-Extended",
] as const;

// Training, search, user-fetch, and control tokens used by AI agents.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "OAI-AdsBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Claude-Agent",
  "anthropic-ai",
  "Google-Extended",
  "Google-CloudVertexBot",
  "Google-Agent",
  "Google-GeminiNotebook",
  "Google-NotebookLM",
  "Gemini-Deep-Research",
  "PerplexityBot",
  "Perplexity-User",
  "GrokBot",
  "xAI-SearchBot",
  "xAI-Bot",
  "Grok-User",
  "meta-externalagent",
  "meta-webindexer",
  "meta-externalfetcher",
  "meta-externalads",
  "FacebookBot",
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
  "Diffbot-User",
  "AI2Bot",
  "ExaSearchBot",
  "ExaUser",
  "ShapBot",
  "Shap-User",
  "KimiBot",
  "Kimi-SearchBot",
  "Kimi-User",
  "Bravebot",
  "AndiBot",
  "AndiAgent",
  "YiyanBot",
  "TongyiBot",
  "PetalBot",
  "ProRataInc",
  "Reflectionbot",
  "KeenableBot",
  "Keenable-User",
  "TavilyBot",
  "FirecrawlAgent",
  "__usage_ai-training",
] as const;

// Link previews, archives, and SEO crawlers that still need the public pages.
const OTHER_BOTS = [
  "facebookexternalhit",
  "Facebot",
  "Twitterbot",
  "LinkedInBot",
  "Slackbot",
  "Slackbot-LinkExpanding",
  "TelegramBot",
  "WhatsApp",
  "Discordbot",
  "Pinterestbot",
  "redditbot",
  "SkypeUriPreview",
  "vkShare",
  "Embedly",
  "archive.org_bot",
  "ia_archiver",
  "AhrefsBot",
  "AhrefsSiteAudit",
  "SemrushBot",
  "MJ12bot",
  "DotBot",
  "dotbot",
  "rogerbot",
  "DataForSeoBot",
  "BLEXBot",
] as const;

const NAMED_CRAWLERS = [...new Set([...SEARCH_CRAWLERS, ...AI_CRAWLERS, ...OTHER_BOTS])];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW,
      },
      {
        userAgent: NAMED_CRAWLERS,
        allow: "/",
        disallow: DISALLOW,
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
