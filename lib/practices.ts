import { getService, type Service } from "@/lib/data";

export const practices = [
  {
    slug: "digital-marketing",
    href: "/digital-marketing",
    navLabel: "Digital Marketing",
    title: "Digital Marketing",
    eyebrow: "Demand",
    short: "SEO, Google Ads, Meta ads, brand, strategy, and creative — planned around leads, CAC, and revenue.",
    image: "/images/service-digital-marketing.jpg",
    imageAlt: "Digital marketing campaigns by Ads House",
  },
  {
    slug: "marketplace",
    href: "/marketplace",
    navLabel: "Marketplace",
    title: "Marketplace",
    eyebrow: "Creators",
    short: "Find local influencers by city, niche, and budget — or hire Ads House to run the campaign.",
    image: "/images/service-marketplace.jpg",
    imageAlt: "Ads House influencer marketplace",
  },
  {
    slug: "web-development",
    href: "/web-development",
    navLabel: "Web Development",
    title: "Web Development",
    eyebrow: "Product",
    short: "Fast Next.js websites and custom software that rank, load, and convert while campaigns run.",
    image: "/images/service-web.jpg",
    imageAlt: "Web development work by Ads House",
  },
  {
    slug: "ai-agents",
    href: "/ai-agents",
    navLabel: "AI Agents",
    title: "AI Agents",
    eyebrow: "Automation",
    short: "Custom AI agents for your team's work, plus lead, support, and ops agents that keep campaigns moving.",
    image: "/images/service-ai-agents.jpg",
    imageAlt: "AI agents and automation by Ads House",
  },
] as const;

export type Practice = (typeof practices)[number];

export const digitalMarketingSlugs = [
  "seo",
  "performance-marketing",
  "marketing-strategy",
  "brand-building",
  "creative-content",
] as const;

export const webDevelopmentSlugs = ["web-development", "custom-software"] as const;

export function servicesBySlugs(slugs: readonly string[]): Service[] {
  return slugs
    .map((slug) => getService(slug))
    .filter((service): service is Service => Boolean(service));
}

export function practiceIsActive(pathname: string, href: string) {
  if (href === "/marketplace") {
    return pathname.startsWith("/marketplace") || pathname === "/services/influencer-marketplace";
  }
  if (href === "/digital-marketing") {
    return (
      pathname === "/digital-marketing" ||
      digitalMarketingSlugs.some((slug) => pathname === `/services/${slug}`)
    );
  }
  if (href === "/web-development") {
    return (
      pathname === "/web-development" ||
      webDevelopmentSlugs.some((slug) => pathname === `/services/${slug}`)
    );
  }
  return pathname === href;
}
