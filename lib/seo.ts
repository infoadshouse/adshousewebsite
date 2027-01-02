import type { Metadata } from "next";
import { canonicalUrl, siteConfig } from "./site";

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
  absolute?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export function createMetadata({
  title,
  description,
  path = "/",
  image = "/images/hero-visual.jpg",
  keywords,
  noIndex = false,
  absolute = false,
  type = "website",
  publishedTime,
  modifiedTime,
}: SeoInput): Metadata {
  const url = canonicalUrl(path);
  const imageUrl = image.startsWith("http")
    ? image
    : new URL(image, siteConfig.url).toString();
  const useAbsolute = absolute || /ads house/i.test(title);

  return {
    title: useAbsolute ? { absolute: title } : title,
    description,
    keywords: [...new Set([...(keywords ?? []), ...siteConfig.keywords])],
    alternates: {
      canonical: url,
      languages: {
        "en-IN": url,
        "x-default": url,
      },
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type,
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 675,
          alt: title,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime: modifiedTime || publishedTime,
            authors: [siteConfig.name],
            section: "Insights",
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      title,
      description,
      images: [imageUrl],
    },
    other: {
      "geo.region": "IN-HR",
      "geo.placename": siteConfig.address.locality,
      "geo.position": `${siteConfig.geo.latitude};${siteConfig.geo.longitude}`,
      ICBM: `${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}`,
    },
  };
}
