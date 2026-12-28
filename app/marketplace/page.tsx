import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { MediaCover } from "@/components/MediaCover";
import { Breadcrumbs } from "@/components/PageHero";
import { PracticeNav } from "@/components/PracticeNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink, SectionEyebrow } from "@/components/ui";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = createMetadata({
  title: "Creator Marketplace | Local influencers in Rohtak",
  description:
    "Find the right influencer for the right business, in the right location. Ads House Marketplace connects creators, businesses, and agencies across India — starting in Rohtak.",
  path: "/marketplace",
  image: "/images/service-marketplace.jpg",
  keywords: ["influencer marketplace India", "local influencers Rohtak"],
});

const faqs = [
  {
    q: "Who is the Ads House Marketplace for?",
    a: "Local creators who want paid collaborations, businesses that need city-level reach, and agencies that manage several clients. Ads House is the first agency on the platform and can also run the campaign for you.",
  },
  {
    q: "Does the marketplace only cover Rohtak?",
    a: "Rohtak and Haryana are the starting market. Profiles can list other cities. Search and filters are built around location, niche, followers, engagement, and budget so a brand is not forced into a national celebrity buy.",
  },
  {
    q: "Can a business post a campaign without hiring Ads House?",
    a: "Yes. Create a business account, post the brief, and review creator applications. If you want Ads House to shortlist, brief, and report the work, use the contact form and we will scope it as a managed campaign.",
  },
  {
    q: "What should a creator put on a profile?",
    a: "City, niche, platforms, follower range, typical rates, and recent work. Brands filter on those fields. A complete profile is easier to match than a username and a follower count.",
  },
  {
    q: "How is this different from a creator directory?",
    a: "A directory stops at a list. This marketplace is a loop: profile, search, campaign, chat, collaboration, and review. The commercial job is a finished collaboration, not a saved contact.",
  },
];

export default function MarketplacePage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Marketplace", path: "/marketplace" },
          ]),
          webPageSchema({
            name: "Creator Marketplace",
            description:
              "Ads House Marketplace matches local creators with businesses by city, niche, and budget, starting in Rohtak.",
            path: "/marketplace",
            type: "CollectionPage",
          }),
          faqSchema(faqs),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Marketplace", href: "/marketplace" },
        ]}
      />
      <PracticeNav />
      <section className="relative overflow-hidden pb-16">
        <div className="hero-blob -left-16 top-10 h-64 w-64 bg-sky/15" />
        <div className="hero-blob right-0 top-24 h-72 w-72 bg-purple/10" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <SectionEyebrow>Creator & local marketing marketplace</SectionEyebrow>
          <h1 className="max-w-4xl font-display text-[1.85rem] font-extrabold tracking-tight text-sky-dark sm:text-4xl md:text-6xl">
            Find the right influencer for the right business, in the right location.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Discover Rohtak and Haryana creators by city, niche, followers, budget, and reach. Post a campaign.
            Apply. Collaborate. Ads House can also run it for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/marketplace/creators">Find creators</ButtonLink>
            <ButtonLink href="/marketplace/campaigns" variant="ghost">
              Browse campaigns
            </ButtonLink>
            <ButtonLink href="/marketplace/register" variant="ghost">
              Join the marketplace
            </ButtonLink>
          </div>
          <div className="img-zoom relative mt-10 h-[240px] overflow-hidden rounded-[2rem] border border-line md:h-[420px]">
            <MediaCover
              src="/images/service-marketplace.jpg"
              alt="Local Indian creators filming a brand campaign"
              sizes="100vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          <p>
            Most Indian brands still hire creators through WhatsApp forwards and city WhatsApp
            groups. That works until the brief is vague, the creator is in the wrong city, or the
            fee has no relation to reach. Ads House Marketplace is the working alternative: a
            profile, a search, a campaign, and a review after the post goes live.
          </p>
          <p>
            Local demand still decides a clinic appointment, a coaching enquiry, a restaurant
            cover, and a retail walk-in. A Rohtak food creator with a tight neighbourhood audience
            can outperform a national account that never visits the shop. The marketplace is built
            for that match — city first, then niche, then budget.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3 md:px-8">
          <RoleCard
            title="Creators"
            body="Build a professional profile, get discovered by local brands, and apply to campaigns around you. List city, niche, platforms, and rates so a business can brief you without a week of back-and-forth."
            href="/marketplace/register?role=creator"
            cta="Join as creator"
          />
          <RoleCard
            title="Businesses"
            body="Search food, fitness, fashion and more. Filter by Rohtak, followers, engagement, and budget. Post a campaign when you already know the offer, the city, and the number of creators you need."
            href="/marketplace/register?role=business"
            cta="Join as business"
          />
          <RoleCard
            title="Agencies"
            body="Manage clients and campaigns in one place. Ads House is the first agency on the platform. We can shortlist creators, brief the shoot, and report what the collaboration actually moved."
            href="/marketplace/agencies/ads-house"
            cta="See Ads House"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <SectionEyebrow>How it works</SectionEyebrow>
        <h2 className="mb-4 font-display text-3xl font-extrabold text-sky-dark md:text-4xl">
          A two-sided loop, not a directory.
        </h2>
        <p className="mb-8 max-w-3xl leading-relaxed text-muted">
          Each step has an owner. Creators keep the profile current. Businesses write a brief a
          creator can accept or decline. Chat stays on the campaign so the deliverable, the date,
          and the fee do not live in three different threads.
        </p>
        <ol className="grid gap-4 md:grid-cols-4">
          {[
            {
              title: "Create a profile",
              body: "Creator, business, or agency. The profile is how the other side decides whether to start a conversation.",
            },
            {
              title: "Search and filter",
              body: "Location, niche, followers, engagement, and budget. Start in Rohtak, then widen the city if the brief needs it.",
            },
            {
              title: "Post or apply",
              body: "Businesses post campaigns. Creators apply. Chat stays attached to the brief so the offer does not drift.",
            },
            {
              title: "Collaborate and review",
              body: "Complete the work, then review. The next brand should be able to see who delivered, not only who posted.",
            },
          ].map((step, i) => (
            <li key={step.title} className="rounded-3xl border border-line bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky">0{i + 1}</p>
              <p className="mt-3 font-medium text-sky-dark">{step.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionEyebrow>When to use it</SectionEyebrow>
          <h2 className="max-w-3xl font-display text-3xl font-extrabold text-sky-dark md:text-4xl">
            Local reach, a managed campaign, or both.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl border border-line bg-card p-7">
              <h3 className="font-display text-2xl font-bold text-sky-dark">Run it yourself</h3>
              <p className="mt-3 leading-relaxed text-muted">
                Join as a business, search creators, and post the campaign. This path fits a shop,
                clinic, or coaching centre that already knows the offer and wants city-level
                creators without a retainer. Browse{" "}
                <Link href="/marketplace/creators" className="font-semibold text-sky hover:underline">
                  local creators
                </Link>{" "}
                or{" "}
                <Link href="/marketplace/campaigns" className="font-semibold text-sky hover:underline">
                  open campaigns
                </Link>{" "}
                before you register.
              </p>
            </article>
            <article className="rounded-3xl border border-line bg-card p-7">
              <h3 className="font-display text-2xl font-bold text-sky-dark">Ask Ads House to run it</h3>
              <p className="mt-3 leading-relaxed text-muted">
                If the brief needs shortlisting, usage rights, a shoot, or a report tied to
                enquiries and walk-ins, brief the studio. Creator work then sits next to SEO, ads,
                and the website instead of living as a one-off post. Start from{" "}
                <Link href="/contact" className="font-semibold text-sky hover:underline">
                  contact
                </Link>{" "}
                or the{" "}
                <Link href="/services/influencer-marketplace" className="font-semibold text-sky hover:underline">
                  influencer marketplace service
                </Link>
                .
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <SectionEyebrow>Questions</SectionEyebrow>
        <h2 className="mb-8 font-display text-3xl font-extrabold text-sky-dark md:text-4xl">
          Marketplace, scoped clearly.
        </h2>
        <FaqList items={faqs} />
      </section>
      <CtaBand />
    </>
  );
}

function RoleCard({
  title,
  body,
  href,
  cta,
}: {
  title: string;
  body: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="rounded-3xl border border-line bg-white p-6 shadow-sm">
      <h2 className="font-display text-2xl font-bold text-sky-dark">{title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
      <ButtonLink href={href} className="mt-6">
        {cta}
      </ButtonLink>
    </div>
  );
}
