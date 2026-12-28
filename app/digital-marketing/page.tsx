import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PracticeNav } from "@/components/PracticeNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { ArrowIcon, ButtonLink, SectionEyebrow } from "@/components/ui";
import { digitalMarketingSlugs, servicesBySlugs } from "@/lib/practices";
import { breadcrumbSchema, faqSchema, itemListSchema, webPageSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

const marketingServices = servicesBySlugs(digitalMarketingSlugs);

const channels = [
  {
    title: "Search that compounds",
    body: "Technical SEO, local pack work, and commercial clusters for Google.in — so demand keeps arriving after ads pause.",
    href: "/services/seo",
  },
  {
    title: "Paid media with a job",
    body: "Google Ads, Performance Max, and Meta planned around CAC, ROAS, and the landing page that has to convert.",
    href: "/services/performance-marketing",
  },
  {
    title: "A plan before the spend",
    body: "Channel mix, offer, and a 90-day operating plan sales can run — not a deck that dies in Drive.",
    href: "/services/marketing-strategy",
  },
  {
    title: "Brand and creative that sell",
    body: "Positioning, identity, films, and performance ads that stop the thumb and then move a number.",
    href: "/services/brand-building",
  },
];

const faqs = [
  {
    q: "Is digital marketing separate from the rest of Ads House?",
    a: "It is a dedicated practice with its own page. SEO, ads, strategy, brand, and creative live here. Websites, software, and the marketplace have their own routes so each job is easy to find.",
  },
  {
    q: "Do you run SEO and Google Ads together?",
    a: "Yes. Paid search rents the click. SEO owns more of the demand over time. Most growing Indian brands need both.",
  },
  {
    q: "Where is the team based?",
    a: "The studio is in Rohtak, Haryana. Campaigns run for brands across India, in person when you want it and remotely otherwise.",
  },
];

export const metadata = createMetadata({
  title: "Digital Marketing Agency in India | SEO, Google Ads, Meta",
  description:
    "Ads House digital marketing in India: SEO, Google Ads, Meta ads, brand, strategy, and creative. Studio in Rohtak, campaigns nationwide.",
  path: "/digital-marketing",
  image: "/images/service-performance.png",
  keywords: [
    "digital marketing agency India",
    "SEO agency India",
    "Google Ads agency India",
    "Meta ads agency India",
  ],
});

export default function DigitalMarketingPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Digital Marketing", path: "/digital-marketing" },
          ]),
          webPageSchema({
            name: "Digital Marketing Agency in India",
            description:
              "SEO, Google Ads, Meta ads, brand, strategy, and creative from Ads House.",
            path: "/digital-marketing",
            type: "CollectionPage",
          }),
          itemListSchema({
            name: "Digital marketing services",
            path: "/digital-marketing",
            items: marketingServices.map((service) => ({
              name: service.title,
              path: `/services/${service.slug}`,
            })),
          }),
          faqSchema(faqs),
        ]}
      />
      <PageHero
        eyebrow="Digital marketing"
        title="Demand you can measure. SEO, ads, brand, and creative in one practice."
        description="This page is the digital marketing practice: search, paid media, strategy, brand, and content. Websites, software, and the creator marketplace sit on their own routes."
        image="/images/service-performance.png"
        imageAlt="Performance marketing work by Ads House"
      />
      <PracticeNav />

      <section className="mx-auto max-w-7xl px-5 pb-8 md:px-8">
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact">
            Start a marketing project
            <ArrowIcon />
          </ButtonLink>
          <ButtonLink href="/services" variant="ghost">
            All services
          </ButtonLink>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        <SectionEyebrow>Channels</SectionEyebrow>
        <h2 className="max-w-3xl font-display text-4xl text-sky-dark md:text-5xl">
          Four jobs. One growth number.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {channels.map((channel) => (
            <Link
              key={channel.href}
              href={channel.href}
              className="rounded-2xl border border-line bg-card p-7 transition hover:-translate-y-1 hover:border-sky/45"
            >
              <h3 className="font-display text-2xl text-sky-dark">{channel.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{channel.body}</p>
              <p className="mt-4 text-sm font-semibold text-sky">Open this channel →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionEyebrow>Inside this practice</SectionEyebrow>
          <h2 className="mb-10 max-w-3xl font-display text-4xl text-sky-dark md:text-5xl">
            Digital marketing services, each with a dedicated page.
          </h2>
          <ServiceCards items={marketingServices} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <SectionEyebrow>Questions</SectionEyebrow>
        <h2 className="mb-8 font-display text-4xl text-sky-dark">Digital marketing, scoped clearly.</h2>
        <FaqList items={faqs} />
      </section>
      <CtaBand />
    </>
  );
}
