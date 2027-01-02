import { MediaCover } from "@/components/MediaCover";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { listInsights } from "@/lib/content";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({
  title: "Ads Agency Insights | Performance Marketing Rohtak",
  description:
    "Playbooks from Ads House: hiring an ads agency in Rohtak, performance marketing, SEO vs Google Ads, and marketing for Haryana and Delhi NCR.",
  path: "/insights",
  image: "/images/insight-seo.jpg",
  keywords: ["ads agency insights", "performance marketing", "marketing agency Rohtak", "SEO Haryana"],
});

export default async function InsightsPage() {
  const insights = await listInsights();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
          ]),
          itemListSchema({
            name: "Ads House insights",
            path: "/insights",
            items: insights.map((item) => ({
              name: item.title,
              path: `/insights/${item.slug}`,
            })),
          }),
        ]}
      />
      <PageHero
        eyebrow="Insights"
        title="Digital marketing insights for Indian brands"
        description="Playbooks from live work: hiring an agency in India, SEO vs ads, social media marketing, brand building, and the Rohtak studio."
        image="/images/insight-seo.jpg"
        imageAlt="Editorial visual for Ads House insights on ranking Indian brands on Google"
      />
      <section className="mx-auto max-w-7xl px-5 pb-10 md:px-8">
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          <p>
            These playbooks come from live work with Indian brands: hiring an agency, choosing SEO
            or Google Ads first, building a local presence in Rohtak, and deciding when brand
            work should sit next to performance. They are written for founders and marketing
            leads who need a decision, not a trend recap.
          </p>
          <p>
            Start with the article that matches the question you are stuck on. If the piece names
            a bottleneck you recognise, brief the studio with the same facts the article asks for:
            the market, the current site, and the number that has to move.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 md:px-8 lg:grid-cols-3">
        {insights.map((post) => (
          <Link
            key={post.slug}
            href={`/insights/${post.slug}`}
            className="group overflow-hidden rounded-[1.6rem] border border-line bg-card shadow-sm"
          >
            <div className="img-zoom relative h-56">
              <MediaCover src={post.image} alt={post.title} sizes="(max-width: 1024px) 100vw, 33vw" />
            </div>
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-sky">
                {post.category} · {post.readTime} · {post.date}
              </p>
              <p className="mt-2 text-xs text-muted">
                {siteConfig.name} · Founded {siteConfig.foundingYear} · {siteConfig.address.locality}
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-sky-dark group-hover:text-sky">{post.title}</h2>
              <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
            </div>
          </Link>
        ))}
        {insights.length === 0 ? <p className="text-muted">New insights will appear here.</p> : null}
      </section>
      <CtaBand />
    </>
  );
}
