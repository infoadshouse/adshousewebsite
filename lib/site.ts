export const siteConfig = {
  name: "Ads House",
  legalName: "Ads House",
  tagline: "Growth. By Design.",
  description:
    "Ads House is an ads agency and marketing agency in Rohtak, Haryana. Performance marketing for Rohtak, Gurugram, Hisar, Delhi NCR, and brands across Haryana.",
  url: "https://www.adshouse.in",
  domain: "adshouse.in",
  locale: "en_IN",
  language: "en-IN",
  email: "info.adshouse@gmail.com",
  phone: "+91 8708892875",
  phoneHref: "tel:+918708892875",
  whatsapp: "https://wa.me/918708892875",
  foundingYear: 2026,
  contentUpdated: "2027-01-02",
  alternateNames: ["Adshouse", "Ad House", "Ads Agency Rohtak", "adshouse.in"],
  address: {
    street: "",
    locality: "Rohtak",
    region: "Haryana",
    postalCode: "124001",
    country: "IN",
    countryName: "India",
  },
  geo: {
    latitude: 28.8955,
    longitude: 76.6066,
  },
  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const,
    opens: "10:00",
    closes: "19:00",
    timezone: "Asia/Kolkata",
  },
  social: {
    instagram: "https://www.instagram.com/adshouse.in/",
    linkedin: "https://www.linkedin.com/company/ads_house",
    x: "https://x.com/adshouserohtak",
    threads: "https://www.threads.com/@adshouse.in",
    youtube: "https://www.youtube.com/@adshouse",
  },
  twitterHandle: "@adshouserohtak",
  cities: ["Rohtak", "Gurugram", "Hisar", "Delhi NCR", "Haryana"],
  keywords: [
    "Ads House",
    "ads house",
    "ad house",
    "ads agency",
    "ad agency",
    "ads agency Rohtak",
    "ad agency Rohtak",
    "marketing agency",
    "marketing agency Rohtak",
    "marketing agency Haryana",
    "marketing agency NCR",
    "performance marketing",
    "performance marketing agency",
    "performance marketing Rohtak",
    "performance marketing Haryana",
    "performance marketing NCR",
    "ads agency Haryana",
    "ads agency Gurugram",
    "ads agency Hisar",
    "ads agency NCR",
    "ads agency Delhi NCR",
    "ad agency Haryana",
    "ad agency Gurugram",
    "ad agency Hisar",
    "Ads House Rohtak",
  ],
} as const;

export const defaultTitle = "Ads House | Ads Agency in Rohtak | Performance Marketing";

/**
 * Absolute URL for canonicals, schema, and the XML sitemap.
 * Homepage uses a trailing slash so it matches Google Search Console
 * (property + URL Inspection are https://www.adshouse.in/) and browser-resolved `/` links.
 */
export function canonicalUrl(path = "/"): string {
  const origin = siteConfig.url.replace(/\/$/, "");
  if (!path || path === "/") return `${origin}/`;
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export function absoluteMediaUrl(path: string) {
  if (!path) return `${siteConfig.url}/images/hero-visual.jpg`;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return canonicalUrl(path);
}

export function googleMapsSearchUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${siteConfig.geo.latitude},${siteConfig.geo.longitude}`;
}

export function postalAddress() {
  const { street, locality, region, postalCode, country } = siteConfig.address;
  return {
    "@type": "PostalAddress" as const,
    ...(street ? { streetAddress: street } : {}),
    addressLocality: locality,
    addressRegion: region,
    postalCode,
    addressCountry: country,
  };
}

export function officeAddressLines() {
  const { street, locality, region, postalCode, countryName } = siteConfig.address;
  return [
    ...(street ? [street] : []),
    `${locality}, ${region} ${postalCode}`,
    countryName,
  ];
}

export type NavChild = {
  href: string;
  label: string;
};

export type NavLink = {
  href: string;
  label: string;
  children?: readonly NavChild[];
};

export const navLinks: readonly NavLink[] = [
  { href: "/", label: "Home" },
  {
    href: "/digital-marketing",
    label: "Digital Marketing",
    children: [
      { href: "/digital-marketing", label: "Overview" },
      { href: "/services/seo", label: "SEO" },
      { href: "/services/performance-marketing", label: "Performance Marketing" },
      { href: "/services/marketing-strategy", label: "Marketing Strategy" },
      { href: "/services/brand-building", label: "Brand Building" },
      { href: "/services/creative-content", label: "Creative & Content" },
    ],
  },
  {
    href: "/marketplace",
    label: "Marketplace",
    children: [
      { href: "/marketplace", label: "Overview" },
      { href: "/marketplace/creators", label: "Find creators" },
      { href: "/marketplace/campaigns", label: "Campaigns" },
      { href: "/marketplace/agencies/ads-house", label: "Ads House agency" },
      { href: "/services/influencer-marketplace", label: "Influencer Marketplace" },
      { href: "/marketplace/register", label: "Join the marketplace" },
      { href: "/marketplace/login", label: "Sign in" },
    ],
  },
  {
    href: "/web-development",
    label: "Web Development",
    children: [
      { href: "/web-development", label: "Overview" },
      { href: "/services/web-development", label: "Website Development" },
      { href: "/services/custom-software", label: "Custom Software" },
    ],
  },
  { href: "/ai-agents", label: "AI Agents" },
  { href: "/work", label: "Work" },
  { href: "/insights", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];

export function navLinkIsActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/marketplace") {
    return pathname.startsWith("/marketplace") || pathname === "/services/influencer-marketplace";
  }
  if (href === "/digital-marketing") {
    return (
      pathname === "/digital-marketing" ||
      ["/services/seo", "/services/performance-marketing", "/services/marketing-strategy", "/services/brand-building", "/services/creative-content"].includes(
        pathname,
      )
    );
  }
  if (href === "/web-development") {
    return (
      pathname === "/web-development" ||
      pathname === "/services/web-development" ||
      pathname === "/services/custom-software"
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
