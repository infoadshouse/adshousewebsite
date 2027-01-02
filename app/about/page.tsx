import Link from "next/link";
import { MediaCover } from "@/components/MediaCover";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { teamPrinciples, trustProof } from "@/lib/data";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import { officeAddressLines, siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "About Ads House | Ads Agency in Rohtak, Haryana",
  description:
    "Ads House is an ads agency and marketing agency in Rohtak, Haryana. Performance marketing, SEO, and brand work for Rohtak, Gurugram, Hisar, and Delhi NCR.",
  path: "/about",
  image: "/images/about-team.jpg",
  keywords: ["about Ads House", "ads agency Rohtak", "marketing agency Haryana", "ad house"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          webPageSchema({
            name: "About Ads House",
            description: "Ads House is an ads agency and digital marketing studio in India, based in Rohtak, Haryana.",
            path: "/about",
            type: "AboutPage",
          }),
        ]}
      />
      <PageHero
        eyebrow="About Ads House"
        title="A pan-India growth studio. Office in Rohtak."
        description="Ads House exists to make ambitious Indian brands impossible to ignore — and easy to buy from."
        image="/images/about-team.jpg"
        imageAlt="Ads House team collaborating in the studio"
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:grid-cols-2 md:px-8">
        <div>
          <h2 className="font-display text-3xl font-bold text-sky-dark md:text-4xl">Who we are</h2>
          <p className="mt-4 leading-relaxed text-muted">
            We are strategists, designers, media operators, engineers, and filmmakers who refuse to
            treat those jobs as separate companies. Founded in {siteConfig.foundingYear}, Ads House
            grew from campaign work into a full growth stack because clients kept asking us to fix
            the website, the funnel, and the product after the ads started working.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Today we serve {trustProof.line.toLowerCase()} from our Rohtak studio — nationwide
            campaigns, and the Influencer Marketplace that matches local creators with businesses by
            city, niche, and budget.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            The work covers SEO, Google Ads, Meta ads, brand, websites, custom software, and custom
            AI agents. A clinic in Rohtak, a coaching centre in Sonipat, and a D2C brand shipping
            across India can brief the same team. The first conversation is always the number that
            has to move: leads, appointments, ROAS, or repeat orders.
          </p>
        </div>
        <div>
          <h2 className="font-display text-3xl font-bold text-sky-dark md:text-4xl">What we believe</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Attention is rented. Preference is owned. Technology is how you scale both. We do not
            write “innovative solutions tailored to your unique needs.” We write briefs that a CFO
            can measure and a customer can feel.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Why we exist: too many Indian brands are over-advertised and under-positioned. We are
            here to correct that — with work that looks expensive and performs like it.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Rankings cannot be sold. A like is not a lead. We would rather decline a vanity
            campaign than report reach that never reached the sales desk. That is why retainers
            start with a diagnosis, not a menu of monthly posts.
          </p>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3 md:px-8">
          {teamPrinciples.map((item) => (
            <article key={item.title} className="rounded-3xl border border-line bg-card p-8 shadow-sm">
              <h3 className="font-display text-2xl font-bold text-sky-dark">{item.title}</h3>
              <p className="mt-3 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:px-8">
        <div className="img-zoom relative h-[360px] overflow-hidden rounded-[2rem] border border-line shadow-sm">
          <MediaCover
            src="/images/cta-studio.jpg"
            alt="Night view of the Ads House studio LED wall"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div>
          <h2 className="font-display text-3xl font-bold text-sky-dark md:text-4xl">How we approach growth</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Diagnose the bottleneck. Build the system. Launch with tracking. Optimise without ego.
            Scale only what the unit economics can carry. That methodology is why retainers last —
            and why {trustProof.line.toLowerCase()} trust the work, with ₹1 Cr+ of influenced
            revenue instead of a wall of awards nobody asked for.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            In practice that means a live audit of the offer, the site, the Google profile, and
            the ads account before spend increases. If the landing page cannot convert, more
            traffic is a cost. If local search is empty, a national Meta campaign will not fill
            the appointment book. We name that constraint in the first reply.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <h2 className="font-display text-3xl font-bold text-sky-dark md:text-4xl">Where we work</h2>
          <p className="mt-4 max-w-2xl text-muted">
            Clients are across India. The only office is in Rohtak — the studio that runs SEO, ads,
            brand, and the creator marketplace. Nearby cities we regularly support include Hisar,
            Sonipat, Panipat, Jhajjar, Bahadurgarh, and Bhiwani. Kickoffs can be in person here or
            remote. Studio hours are Monday to Saturday, 10:00–19:00 IST.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/locations/rohtak"
              className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-sky-dark hover:border-sky hover:text-sky"
            >
              Rohtak HQ
            </Link>
            <Link
              href="/marketplace"
              className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-sky-dark hover:border-sky hover:text-sky"
            >
              Influencer Marketplace
            </Link>
          </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <h2 className="font-display text-3xl font-bold text-sky-dark md:text-4xl">Business details</h2>
        <p className="mt-4 max-w-2xl text-muted">
          Use this NAP on Google Business Profile and citations. It should match the footer and the
          Rohtak office page.
        </p>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.18em] text-sky">Legal name</dt>
            <dd className="mt-1 text-sky-dark">{siteConfig.legalName}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.18em] text-sky">Founded</dt>
            <dd className="mt-1 text-sky-dark">{siteConfig.foundingYear}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.18em] text-sky">Studio</dt>
            <dd className="mt-1 text-sky-dark">{officeAddressLines().join(", ")}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.18em] text-sky">Hours</dt>
            <dd className="mt-1 text-sky-dark">
              Mon–Sat {siteConfig.hours.opens}–{siteConfig.hours.closes} IST
            </dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.18em] text-sky">Email</dt>
            <dd className="mt-1">
              <a className="text-sky hover:underline" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.18em] text-sky">Phone</dt>
            <dd className="mt-1">
              <a className="text-sky hover:underline" href={siteConfig.phoneHref}>
                {siteConfig.phone}
              </a>
            </dd>
          </div>
        </dl>
      </section>
      <CtaBand />
    </>
  );
}
