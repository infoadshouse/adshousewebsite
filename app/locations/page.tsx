import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { trustProof } from "@/lib/data";
import { locationHubFaqs, locations } from "@/lib/locations";
import { breadcrumbSchema, faqSchema, itemListSchema, webPageSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "Ads Agency in Rohtak | Ads House Studio, Haryana",
  description:
    "Visit Ads House in Rohtak, Haryana — our only office. Ads agency and performance marketing for Rohtak, Gurugram, Hisar, Delhi NCR, and the rest of Haryana.",
  path: "/locations",
  image: "/images/about-team.jpg",
  keywords: ["Ads House Rohtak office", "ads agency Rohtak", "marketing agency Haryana", "ads agency NCR"],
});

export default function LocationsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
          ]),
          webPageSchema({
            name: "Ads House office in Rohtak",
            description: "The Ads House studio in Rohtak, Haryana — our only office.",
            path: "/locations",
            type: "CollectionPage",
          }),
          itemListSchema({
            name: "Ads House office",
            path: "/locations",
            items: locations.map((location) => ({
              name: `Ads House ads agency in ${location.name}`,
              path: `/locations/${location.slug}`,
            })),
          }),
          faqSchema(locationHubFaqs),
        ]}
      />
      <PageHero
        eyebrow="Office"
        title="Ads House studio in Rohtak"
        description={`Ads House is headquartered in ${siteConfig.address.locality}, ${siteConfig.address.region}. One office. SEO, ads, brand, and engineering under one roof.`}
        image="/images/about-team.jpg"
        imageAlt="Ads House studio in Rohtak, Haryana — digital marketing agency serving India"
      />
      <section className="mx-auto max-w-7xl px-5 pb-12 md:px-8">
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          <p>
            Ads House keeps one office on purpose. Strategy, media, design, and engineering sit in
            the same studio in Rohtak, Haryana. That is where briefs are read, campaigns are
            planned, and Next.js sites are shipped. {trustProof.line} across India hire the same
            team. Local operators can sit with us in person.
          </p>
          <p>
            Rohtak businesses compete in two markets at once. Local search still decides the
            clinic appointment, the coaching enquiry, and the retail walk-in. National search and
            paid social decide who scales beyond the city. From this studio we run both: Google
            Business Profile and local pages for nearby demand, and SEO, Google Ads, and Meta ads
            for brands selling across India.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {locations.map((location) => (
            <Link
              key={location.slug}
              href={`/locations/${location.slug}`}
              className="group rounded-[1.6rem] border border-line bg-white p-7 shadow-[0_12px_32px_rgba(15,23,42,0.06)] transition hover:-translate-y-1"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky">
                Headquarters
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-sky-dark group-hover:text-sky">
                {location.name}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {location.state} · Digital marketing, SEO, ads, web
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{location.intro.slice(0, 160)}…</p>
              <span className="mt-5 inline-block text-sm font-semibold text-sky">
                Digital marketing agency in {location.name} →
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="max-w-3xl font-display text-3xl font-extrabold text-sky-dark md:text-4xl">
            What the Rohtak studio actually runs
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">
            The office page is not a list of satellite cities. It is the headquarters. From here
            we brief SEO, Google Ads, Meta ads, brand, websites, custom software, AI agents, and
            the creator marketplace. Nearby work often starts with local search and a site that
            converts the call. National work uses the same operators, the same tracking, and the
            same commercial KPIs.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="rounded-3xl border border-line bg-card p-7">
              <h3 className="font-display text-2xl font-bold text-sky-dark">In-person briefs</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Book through the contact form. A studio visit is useful when we should see the
                shop, clinic, or yard — not only the ads account. Hours are Monday to Saturday,
                10:00–19:00 IST.
              </p>
            </article>
            <article className="rounded-3xl border border-line bg-card p-7">
              <h3 className="font-display text-2xl font-bold text-sky-dark">Nearby Haryana cities</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Hisar, Sonipat, Panipat, Jhajjar, Bahadurgarh, and Bhiwani are regular service
                areas. The work is still run from Rohtak. We do not open a second office to look
                local on a map.
              </p>
            </article>
            <article className="rounded-3xl border border-line bg-card p-7">
              <h3 className="font-display text-2xl font-bold text-sky-dark">Pan-India campaigns</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                You do not need to be in Haryana to hire Ads House. Remote kickoffs use the same
                diagnosis: the offer, the funnel, tracking, and the number that has to move.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <h2 className="mb-8 font-display text-3xl font-extrabold text-sky-dark">
          Looking for a local partner?
        </h2>
        <FaqList items={locationHubFaqs} />
      </section>
      <CtaBand />
    </>
  );
}
