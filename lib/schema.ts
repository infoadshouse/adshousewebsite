import { canonicalUrl, googleMapsSearchUrl, postalAddress, siteConfig, absoluteMediaUrl } from "./site";

export function brandSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Brand",
    "@id": `${siteConfig.url}/#brand`,
    name: siteConfig.name,
    alternateName: [...siteConfig.alternateNames],
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService", "AdvertisingAgency"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: [...siteConfig.alternateNames],
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/logo.png`,
      contentUrl: `${siteConfig.url}/logo.png`,
      width: 512,
      height: 512,
      caption: "Ads House",
    },
    image: `${siteConfig.url}/images/hero-visual.jpg`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    foundingDate: String(siteConfig.foundingYear),
    slogan: siteConfig.tagline,
    brand: { "@id": `${siteConfig.url}/#brand` },
    naics: "541810",
    identifier: {
      "@type": "PropertyValue",
      name: "domain",
      value: siteConfig.domain,
    },
    hasMap: googleMapsSearchUrl(),
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "State", name: "Haryana" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
      {
        "@type": "City",
        name: "Rohtak",
        containedInPlace: { "@type": "State", name: "Haryana" },
      },
      {
        "@type": "City",
        name: "Gurugram",
        containedInPlace: { "@type": "State", name: "Haryana" },
      },
      {
        "@type": "City",
        name: "Hisar",
        containedInPlace: { "@type": "State", name: "Haryana" },
      },
    ],
    address: postalAddress(),
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    sameAs: Object.values(siteConfig.social),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        contactType: "sales",
        email: siteConfig.email,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    knowsAbout: [
      "Ads agency",
      "Ad agency",
      "Marketing agency",
      "Performance marketing",
      "Digital marketing",
      "Search engine optimisation",
      "Google Ads",
      "Meta ads",
      "Brand strategy",
      "Web development",
      "Influencer marketing",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital marketing services",
      itemListElement: [
        "Brand Building",
        "Performance Marketing",
        "SEO",
        "Marketing Strategy",
        "Web Development",
        "Custom Software",
        "Creative & Content",
        "Influencer Marketplace",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          provider: { "@id": `${siteConfig.url}/#organization` },
        },
      })),
    },
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AdvertisingAgency",
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    alternateName: [...siteConfig.alternateNames],
    url: siteConfig.url,
    image: `${siteConfig.url}/images/hero-visual.jpg`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "₹₹₹",
    parentOrganization: { "@id": `${siteConfig.url}/#organization` },
    brand: { "@id": `${siteConfig.url}/#brand` },
    hasMap: googleMapsSearchUrl(),
    address: postalAddress(),
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    openingHoursSpecification: siteConfig.hours.days.map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: day,
      opens: siteConfig.hours.opens,
      closes: siteConfig.hours.closes,
    })),
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "State", name: "Haryana" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
      { "@type": "City", name: "Rohtak" },
      { "@type": "City", name: "Gurugram" },
      { "@type": "City", name: "Hisar" },
    ],
  };
}

export function businessEntities() {
  return [brandSchema(), organizationSchema(), localBusinessSchema()];
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    alternateName: [...siteConfig.alternateNames],
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteConfig.url}/#organization` },
    about: { "@id": `${siteConfig.url}/#brand` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/marketplace/creators?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function webPageSchema(input: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "FAQPage";
}) {
  return {
    "@context": "https://schema.org",
    "@type": input.type || "WebPage",
    "@id": `${canonicalUrl(input.path)}#webpage`,
    url: canonicalUrl(input.path),
    name: input.name,
    description: input.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    about: { "@id": `${siteConfig.url}/#organization` },
    ...(input.path !== "/"
      ? { breadcrumb: { "@id": `${canonicalUrl(input.path)}#breadcrumb` } }
      : {}),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  const lastPath = items[items.length - 1]?.path || "/";
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl(lastPath)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl(input.path)}#service`,
    name: input.name,
    description: input.description,
    image: absoluteMediaUrl(input.image),
    url: canonicalUrl(input.path),
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: [
      { "@type": "State", name: "Haryana" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
      { "@type": "City", name: "Rohtak" },
      { "@type": "City", name: "Gurugram" },
      { "@type": "City", name: "Hisar" },
    ],
    serviceType: input.name,
  };
}

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  image: string;
  date: string;
  modified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    image: absoluteMediaUrl(input.image),
    datePublished: input.date,
    dateModified: input.modified || input.date,
    author: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: canonicalUrl(input.path),
    inLanguage: "en-IN",
  };
}

export function itemListSchema(input: { name: string; path: string; items: { name: string; path: string }[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: input.name,
    url: canonicalUrl(input.path),
    numberOfItems: input.items.length,
    itemListElement: input.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: canonicalUrl(item.path),
    })),
  };
}

export function profilePageSchema(input: {
  name: string;
  description: string;
  path: string;
  image?: string;
  location?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${canonicalUrl(input.path)}#profile`,
    url: canonicalUrl(input.path),
    name: input.name,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    mainEntity: {
      "@type": "Person",
      name: input.name,
      description: input.description,
      url: canonicalUrl(input.path),
      ...(input.image ? { image: input.image.startsWith("http") ? input.image : `${siteConfig.url}${input.image}` } : {}),
      ...(input.location
        ? {
            address: {
              "@type": "PostalAddress",
              addressLocality: input.location,
              addressCountry: "IN",
            },
          }
        : {}),
    },
  };
}
