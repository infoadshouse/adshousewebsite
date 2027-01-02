import type { MetadataRoute } from "next";
import { caseStudies as staticCaseStudies, insights as staticInsights, services } from "@/lib/data";
import { locations } from "@/lib/locations";
import { tryConnectDb } from "@/lib/db";
import { listCaseStudies, listInsights } from "@/lib/content";
import { canonicalUrl, siteConfig } from "@/lib/site";
import { Campaign } from "@/models/Campaign";
import { InfluencerProfile } from "@/models/InfluencerProfile";

/** Cached for Googlebot. Keep Mongo waits from 500ing the sitemap. */
export const revalidate = 3600;

const CONTENT_TIMEOUT_MS = 12000;

function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(fallback), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      () => {
        clearTimeout(timer);
        resolve(fallback);
      },
    );
  });
}

function page(
  path: string,
  updated: Date,
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>,
  priority: number,
): MetadataRoute.Sitemap[number] {
  return { url: canonicalUrl(path), lastModified: updated, changeFrequency, priority };
}

function uniqueByUrl(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  return entries.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}

function coreRoutes(updated: Date): MetadataRoute.Sitemap {
  return [
    page("/", updated, "weekly", 1),
    page("/digital-marketing", updated, "weekly", 0.9),
    page("/services", updated, "weekly", 0.9),
    page("/web-development", updated, "weekly", 0.9),
    page("/ai-agents", updated, "weekly", 0.9),
    page("/work", updated, "weekly", 0.9),
    page("/work/methodology", updated, "monthly", 0.7),
    page("/locations", updated, "weekly", 0.9),
    page("/about", updated, "monthly", 0.7),
    page("/insights", updated, "weekly", 0.8),
    page("/testimonials", updated, "monthly", 0.7),
    page("/contact", updated, "monthly", 0.8),
    page("/marketplace", updated, "weekly", 0.85),
    page("/marketplace/creators", updated, "daily", 0.8),
    page("/marketplace/campaigns", updated, "daily", 0.8),
    page("/marketplace/agencies/ads-house", updated, "monthly", 0.7),
    page("/privacy", updated, "yearly", 0.3),
    page("/terms", updated, "yearly", 0.3),
    ...services.map((item) => page(`/services/${item.slug}`, updated, "monthly", 0.85)),
    ...locations.map((item) => page(`/locations/${item.slug}`, updated, "monthly", item.isHq ? 0.9 : 0.8)),
  ];
}

function workRoutes(
  items: Array<{ slug: string }>,
  updated: Date,
): MetadataRoute.Sitemap {
  return items
    .filter((item) => item.slug)
    .map((item) => page(`/work/${item.slug}`, updated, "monthly", 0.8));
}

function insightRoutes(
  items: Array<{ slug: string; date?: string }>,
  updated: Date,
): MetadataRoute.Sitemap {
  return items
    .filter((item) => item.slug)
    .map((item) => ({
      url: canonicalUrl(`/insights/${item.slug}`),
      lastModified: item.date ? new Date(item.date) : updated,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));
}

async function marketplaceRoutes(updated: Date): Promise<MetadataRoute.Sitemap> {
  if (!(await tryConnectDb())) return [];

  const [creators, campaigns] = await Promise.all([
    InfluencerProfile.find({}, "username updatedAt").lean(),
    Campaign.find({ status: "open" }, "_id updatedAt").lean(),
  ]);

  const routes: MetadataRoute.Sitemap = [];

  for (const creator of creators as Array<{ username?: string; updatedAt?: Date }>) {
    if (!creator.username) continue;
    routes.push({
      url: canonicalUrl(`/marketplace/creators/${encodeURIComponent(creator.username)}`),
      lastModified: creator.updatedAt ? new Date(creator.updatedAt) : updated,
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  for (const campaign of campaigns as Array<{ _id: unknown; updatedAt?: Date }>) {
    routes.push({
      url: canonicalUrl(`/marketplace/campaigns/${encodeURIComponent(String(campaign._id))}`),
      lastModified: campaign.updatedAt ? new Date(campaign.updatedAt) : updated,
      changeFrequency: "daily",
      priority: 0.65,
    });
  }

  return routes;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const updated = new Date(siteConfig.contentUpdated);

  const [publishedWork, publishedInsights, marketplace] = await Promise.all([
    withTimeout(listCaseStudies(), CONTENT_TIMEOUT_MS, null),
    withTimeout(listInsights(), CONTENT_TIMEOUT_MS, null),
    withTimeout(marketplaceRoutes(updated), CONTENT_TIMEOUT_MS, []),
  ]);

  return uniqueByUrl([
    ...coreRoutes(updated),
    ...workRoutes(publishedWork ?? staticCaseStudies, updated),
    ...insightRoutes(publishedInsights ?? staticInsights, updated),
    ...marketplace,
  ]);
}
