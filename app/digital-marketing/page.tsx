import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { MediaCover } from "@/components/MediaCover";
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
    image: "/images/service-seo.jpg",
    imageAlt: "SEO rankings and local search work",
  },
  {
    title: "Paid media with a job",
    body: "Google Ads, Performance Max, and Meta planned around CAC, ROAS, and the landing page that has to convert.",
    href: "/services/performance-marketing",
    image: "/images/service-performance.jpg",
    imageAlt: "Media buyers reviewing Google Ads and Meta performance",
  },
  {
    title: "A plan before the spend",
    body: "Channel mix, offer, and a 90-day operating plan sales can run — not a deck that dies in Drive.",
    href: "/services/marketing-strategy",
    image: "/images/service-strategy.jpg",
    imageAlt: "Marketing strategy workshop with a 90-day plan",
  },
  {
    title: "Brand and creative that sell",
    body: "Positioning, identity, films, and performance ads that stop the thumb and then move a number.",
    href: "/services/brand-building",
    image: "/images/service-brand.jpg",
    imageAlt: "Brand identity system with packaging and stationery",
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
  {
    q: "What should a digital marketing brief include?",
    a: "The market, the offer, the current site, and the number that has to move — leads, CAC, ROAS, or revenue. Live ads accounts and analytics help after the first diagnosis.",
  },
  {
    q: "Do you sell monthly posting packages?",
    a: "No. We sell movement in a commercial number. Content and creative are scoped because they serve search, ads, or the brand — not because a calendar needs filling.",
  },
];

export const metadata = createMetadata({
  title: "Marketing Agency in Rohtak | Performance Marketing & SEO",
  description:
    "Ads House is a marketing agency in Rohtak, Haryana: performance marketing, SEO, Google Ads, Meta ads, and brand. Serving Gurugram, Hisar, Delhi NCR, and Haryana.",
  path: "/digital-marketing",
  image: "/images/service-digital-marketing.jpg",
  keywords: [
    "marketing agency",
    "marketing agency Rohtak",
    "performance marketing",
    "ads agency Rohtak",
    "marketing agency Haryana",
    "marketing agency NCR",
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
        image="/images/service-digital-marketing.jpg"
        imageAlt="Digital marketing team reviewing SEO, ads, and brand creative"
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

      <section className="mx-auto max-w-7xl px-5 pb-8 md:px-8">
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          <p>
            Digital marketing at Ads House is a practice with a commercial job. Search has to keep
            bringing demand after ads pause. Paid media has to buy visits the landing page can
            convert. Brand and creative have to make the offer easier to choose. Strategy sits
            above those jobs so the channel mix follows the number, not the last vendor who
            pitched a package.
          </p>
          <p>
            Indian buyers search in English and Hinglish, message on WhatsApp, and still walk into
            a clinic or coaching centre after they find you on Google. We plan for that path from
            the Rohtak studio: local pack work for nearby demand, Google.in pages for national
            queries, and Meta creative that stops the thumb and then asks for the enquiry. If the
            website cannot convert, we say so before spend increases.
          </p>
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
              className="overflow-hidden rounded-2xl border border-line bg-card transition hover:-translate-y-1 hover:border-sky/45"
            >
              <div className="img-zoom relative h-44 overflow-hidden">
                <MediaCover src={channel.image} alt={channel.imageAlt} sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div className="p-7">
                <h3 className="font-display text-2xl text-sky-dark">{channel.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{channel.body}</p>
                <p className="mt-4 text-sm font-semibold text-sky">Open this channel →</p>
              </div>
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
