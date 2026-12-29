import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "plus.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "*.s3.amazonaws.com", pathname: "/**" },
      { protocol: "https", hostname: "*.s3.*.amazonaws.com", pathname: "/**" },
      { protocol: "https", hostname: "s3.*.amazonaws.com", pathname: "/**" },
      ...(process.env.S3_PUBLIC_HOST
        ? [{ protocol: "https" as const, hostname: process.env.S3_PUBLIC_HOST, pathname: "/**" }]
        : []),
    ],
  },
  async redirects() {
    const retiredOffices = [
      "delhi-ncr",
      "mumbai",
      "bengaluru",
      "hyderabad",
      "pune",
      "chennai",
      "ahmedabad",
      "kolkata",
    ];
    return [
      {
        source: "/",
        has: [{ type: "host", value: "adshouse.in" }],
        destination: "https://www.adshouse.in/",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "adshouse.in" }],
        destination: "https://www.adshouse.in/:path*",
        permanent: true,
      },
      ...retiredOffices.map((slug) => ({
        source: `/locations/${slug}`,
        destination: "/locations/rohtak",
        permanent: true,
      })),
      { source: "/work/velora-fashion", destination: "/work/house-of-aari", permanent: true },
      { source: "/work/nexpay-fintech", destination: "/work/verma-associates", permanent: true },
      { source: "/work/lumora-skincare", destination: "/work/niva-botanics", permanent: true },
      { source: "/work/bitekart-food", destination: "/work/oven-and-oak", permanent: true },
      { source: "/work/learnly-edtech", destination: "/work/brightpath-coaching", permanent: true },
      { source: "/marketing", destination: "/digital-marketing", permanent: true },
      { source: "/web", destination: "/web-development", permanent: true },
      { source: "/blog", destination: "/insights", permanent: true },
      { source: "/blogs", destination: "/insights", permanent: true },
      { source: "/blog/:slug", destination: "/insights/:slug", permanent: true },
      { source: "/blogs/:slug", destination: "/insights/:slug", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/google23e6444971272bf3.html",
        headers: [
          { key: "Content-Type", value: "text/html; charset=utf-8" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
      {
        source: "/dashboard/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/marketplace/login",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        source: "/marketplace/register",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ];
  },
};

export default nextConfig;
