import { Suspense } from "react";
import { Breadcrumbs } from "@/components/PageHero";
import { CreatorSearch } from "@/components/marketplace/CreatorSearch";
import { SectionEyebrow } from "@/components/ui";
import { tryConnectDb } from "@/lib/db";
import { DEFAULT_CREATOR_QUERY } from "@/lib/marketplace/constants";
import { searchCreators } from "@/lib/marketplace/search-creators";
import { createMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({
  title: "Find local influencers in Rohtak & Haryana",
  description:
    "Search Instagram, YouTube and more creators by city, category, followers, engagement, and budget — Rohtak, Gurugram, Hisar, Haryana, and Delhi NCR.",
  path: "/marketplace/creators",
  keywords: ["local influencers Rohtak", "find Instagram creators Haryana", "influencers Gurugram", "influencers Hisar"],
});

export default async function CreatorsPage() {
  const connected = await tryConnectDb();
  const initialCreators = connected ? await searchCreators(new URLSearchParams(DEFAULT_CREATOR_QUERY)) : [];

  return (
    <div className="pb-16">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Marketplace", href: "/marketplace" },
          { name: "Creators", href: "/marketplace/creators" },
        ]}
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionEyebrow>Advanced search</SectionEyebrow>
        <h1 className="mb-4 font-display text-4xl font-extrabold text-sky-dark">Local creators</h1>
        <p className="mb-8 max-w-3xl text-lg leading-relaxed text-muted">
          Search Ads House Marketplace for creators by city, category, followers, engagement, and
          budget. Start in Rohtak and Haryana, then widen the city if the brief needs it. A useful
          match is a creator whose audience already lives near the shop, clinic, or campus — not
          only a large national account. Open a profile, then apply or invite from a campaign.
        </p>
        <Suspense fallback={<p className="text-muted">Loading search…</p>}>
          <CreatorSearch initialCreators={initialCreators} initialQuery={DEFAULT_CREATOR_QUERY} />
        </Suspense>
      </div>
    </div>
  );
}
