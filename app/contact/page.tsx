import { FaqList } from "@/components/FaqList";
import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, businessEntities, faqSchema, webPageSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import { googleMapsSearchUrl, officeAddressLines, siteConfig } from "@/lib/site";
import Link from "next/link";

export const metadata = createMetadata({
  title: "Contact Ads House | Ads Agency in Rohtak",
  description:
    "Talk to Ads House, an ads agency in Rohtak, about performance marketing, SEO, Google Ads, and Meta ads for Rohtak, Gurugram, Hisar, Haryana, and Delhi NCR.",
  path: "/contact",
  image: "/images/cta-studio.jpg",
  keywords: ["contact Ads House", "hire ads agency Rohtak", "marketing agency Haryana"],
});

const mapSrc = `https://maps.google.com/maps?q=${siteConfig.geo.latitude},${siteConfig.geo.longitude}&z=12&output=embed`;

const briefPoints = [
  {
    title: "The brand and the market",
    body: "Name the company, the city or cities you sell in, and who the buyer is. A clinic in Rohtak, a D2C brand shipping across India, and a B2B manufacturer in Haryana need different first moves.",
  },
  {
    title: "The number that has to move",
    body: "Leads, appointments, site visits, ROAS, CAC, or repeat orders. If you only say “more visibility,” we will ask which commercial result that visibility is supposed to produce.",
  },
  {
    title: "What is already running",
    body: "Current website, Google Business Profile, ads accounts, and any agency or freelancer still on the work. Screenshots and live URLs beat a long pitch deck.",
  },
  {
    title: "Budget and timing",
    body: "Pick a monthly range or a project fee on the form. Tell us if a festive window, a launch, or a sales target is already dated. Scope follows the number, not a generic package.",
  },
];

const nextSteps = [
  {
    step: "01",
    title: "A strategist reads the brief",
    body: "We reply within one business day, Monday to Saturday. The first note is a diagnosis: what looks like the bottleneck, what we still need to see, and whether a call or a studio visit is useful.",
  },
  {
    step: "02",
    title: "We scope the first lever",
    body: "SEO, Google Ads, Meta ads, brand, the website, software, AI agents, or the creator marketplace. One job can start the work. We still name the constraint so a single service is not asked to fix a different problem.",
  },
  {
    step: "03",
    title: "Kickoff from Rohtak or remote",
    body: "The studio is in Rohtak, Haryana. Local operators can brief in person. Brands elsewhere in India run the same process on a call. Paid work starts only after scope, fees, and terms are agreed in writing.",
  },
];

const enquiryRoutes = [
  {
    title: "Digital marketing",
    body: "SEO, Google Ads, Meta ads, strategy, brand, and creative planned around a commercial KPI.",
    href: "/digital-marketing",
  },
  {
    title: "Web development",
    body: "Next.js marketing sites, Core Web Vitals, SEO architecture, and custom software when the site is not enough.",
    href: "/web-development",
  },
  {
    title: "AI agents",
    body: "Custom agents for your team’s work, plus lead qualification, WhatsApp follow-up, support, and reporting.",
    href: "/ai-agents",
  },
  {
    title: "Creator marketplace",
    body: "Local influencers matched by city, niche, and budget — starting in Rohtak, with Ads House able to run the campaign.",
    href: "/marketplace",
  },
];

const faqs = [
  {
    q: "How quickly does Ads House reply to a contact form?",
    a: "A strategist replies within one business day. Studio hours are Monday to Saturday, 10:00–19:00 IST. Messages that arrive on Sunday are read on Monday.",
  },
  {
    q: "Do I need to visit the Rohtak studio?",
    a: "No. Rohtak is our only office and where the team sits. You can brief on a call, WhatsApp, or email. In-person kickoffs are useful when we should see the shop, clinic, or operation, not just the ads account.",
  },
  {
    q: "What should I write in the project brief?",
    a: "The brand, the market, the number you want to move, what is already live, and a budget range. Links to the website, Google profile, and ads accounts help us diagnose faster than a long company history.",
  },
  {
    q: "Can I enquire about one service only?",
    a: "Yes. Many retainers start with SEO, ads, the website, or an AI agent. We still look at the funnel so the first service is aimed at the real constraint.",
  },
  {
    q: "Is submitting the form a contract?",
    a: "No. The form starts a conversation. A paid engagement begins only when both sides agree scope, fees, and terms in writing. Media spend, production, and third-party tools are billed as agreed in that paperwork.",
  },
  {
    q: "Who should contact Ads House?",
    a: "Founders, marketing leads, and operators who want pipeline they can measure — clinics, coaching centres, retail, real estate, D2C, and B2B firms in Rohtak, across Haryana, and the rest of India. We already work with 50+ clients and partners, and we take brands investing in growth, not vanity campaigns.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          ...businessEntities(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          webPageSchema({
            name: "Contact Ads House",
            description: "Contact Ads House, a digital marketing and ads agency in India. Studio in Rohtak, Haryana.",
            path: "/contact",
            type: "ContactPage",
          }),
          faqSchema(faqs),
        ]}
      />
      <PageHero
        eyebrow="Contact Ads House"
        title="Start a project with Ads House"
        description="Share the brand, the market, and the number you want to move — anywhere in India. A strategist from the Rohtak studio replies within one business day with a diagnosis, not a generic package."
        image="/images/cta-studio.jpg"
        imageAlt="Ads House studio in Rohtak ready for a new campaign briefing"
      />
      <section className="mx-auto max-w-7xl px-5 pb-12 md:px-8">
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          <p>
            Ads House is a digital marketing and ads agency in India. From one studio in Rohtak we
            run SEO, Google Ads, Meta ads, brand, websites, custom software, AI agents, and the
            Influencer Marketplace for local operators and pan-India brands.
          </p>
          <p>
            Use this page when you want a person to read the brief. Write the company, the cities
            you sell in, and the commercial result that matters this quarter. If the first lever is
            unclear, say so — “not sure yet” is a valid service on the form, and we will name the
            bottleneck before we sell work.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 lg:grid-cols-[1.1fr_0.9fr] md:px-8">
        <div className="rounded-[2rem] border border-line bg-card p-6 shadow-sm md:p-10">
          <h2 className="font-display text-2xl font-bold text-sky-dark">Start a Project</h2>
          <p className="mt-2 text-sm text-muted">
            We work with brands investing in growth, not vanity campaigns. Include the live site,
            the market, and the number that has to move.
          </p>
          <div className="mt-8">
            <InquiryForm />
          </div>
        </div>
        <aside className="space-y-6">
          <div className="rounded-3xl border border-line bg-white p-7 shadow-sm">
            <h2 className="font-display text-xl font-bold text-sky-dark">Studio</h2>
            <p className="mt-3 text-muted">
              {siteConfig.name}
              <br />
              {officeAddressLines().map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p className="mt-3 text-sm text-muted">
              Mon–Sat {siteConfig.hours.opens}–{siteConfig.hours.closes} IST
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              This is our only office. Book a kickoff through the form so someone is on site to
              meet you. Walk-ins without a brief slow the diagnosis.
            </p>
            <Link href="/locations/rohtak" className="mt-4 inline-block text-sm font-semibold text-sky hover:underline">
              Digital marketing agency in Rohtak →
            </Link>
            <a
              href={googleMapsSearchUrl()}
              className="mt-3 block text-sm font-semibold text-sky hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              Open studio in Google Maps →
            </a>
          </div>
          <div className="rounded-3xl border border-line bg-white p-7 shadow-sm">
            <h2 className="font-display text-xl font-bold text-sky-dark">Direct</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Prefer email, phone, or WhatsApp? Use the same brief: brand, market, and the number
              you want to move. We still reply within one business day.
            </p>
            <p className="mt-3">
              <a className="break-all text-sky hover:underline" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </p>
            <p className="mt-2">
              <a className="hover:text-sky" href={siteConfig.phoneHref}>
                {siteConfig.phone}
              </a>
            </p>
            <p className="mt-2">
              <a className="hover:text-sky" href={siteConfig.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-line shadow-sm">
            <iframe
              title="Ads House location in Rohtak, Haryana"
              src={mapSrc}
              className="h-56 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </aside>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-sky">The brief</p>
          <h2 className="max-w-3xl font-display text-3xl font-extrabold text-sky-dark md:text-4xl">
            What to include so the first reply is useful
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">
            A short, specific brief gets a faster diagnosis than a long company story. Four facts
            are enough to start. We will ask for ads access, analytics, and a live walkthrough only
            after we know the job.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {briefPoints.map((item) => (
              <article key={item.title} className="rounded-3xl border border-line bg-card p-7 shadow-sm">
                <h3 className="font-display text-2xl font-bold text-sky-dark">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-sky">After you write</p>
        <h2 className="max-w-3xl font-display text-3xl font-extrabold text-sky-dark md:text-4xl">
          From first reply to a scoped kickoff
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {nextSteps.map((item) => (
            <article key={item.step} className="rounded-3xl border border-line bg-white p-7 shadow-sm">
              <p className="font-display text-2xl font-extrabold text-sky">{item.step}</p>
              <h3 className="mt-3 font-display text-xl font-bold text-sky-dark">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-sky">What you can brief</p>
          <h2 className="max-w-3xl font-display text-3xl font-extrabold text-sky-dark md:text-4xl">
            One studio. Four practices you can start from.
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">
            Pick the practice that matches the job, or tell us the outcome and we will route the
            brief. Nearby cities we regularly support from Rohtak include Hisar, Sonipat, Panipat,
            Jhajjar, Bahadurgarh, and Bhiwani. The same team also runs national campaigns.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {enquiryRoutes.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-3xl border border-line bg-card p-7 shadow-sm transition hover:-translate-y-1 hover:border-sky/45"
              >
                <h3 className="font-display text-2xl font-bold text-sky-dark">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-sky">Open this practice →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-sky">Questions</p>
        <h2 className="mb-8 font-display text-3xl font-extrabold text-sky-dark md:text-4xl">
          Contact, visits, and how a project starts
        </h2>
        <FaqList items={faqs} />
      </section>
    </>
  );
}
