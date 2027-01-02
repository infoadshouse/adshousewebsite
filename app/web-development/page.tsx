import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { MediaCover } from "@/components/MediaCover";
import { PageHero } from "@/components/PageHero";
import { PracticeNav } from "@/components/PracticeNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { ArrowIcon, ButtonLink, SectionEyebrow } from "@/components/ui";
import { getService } from "@/lib/data";
import { servicesBySlugs, webDevelopmentSlugs } from "@/lib/practices";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

const webService = getService("web-development");
const webServices = servicesBySlugs(webDevelopmentSlugs);

const stack = [
  { label: "Next.js", detail: "Server-rendered marketing sites built to rank on Google.in." },
  { label: "Core Web Vitals", detail: "Performance budgets so Google and customers both stay." },
  { label: "SEO architecture", detail: "Clean URLs, schema, and internal links from day one." },
  { label: "Conversion design", detail: "Proof, offers, and CTAs placed like a growth team designed them." },
  { label: "CMS publishing", detail: "Case studies, insights, and landing pages your team can ship." },
  { label: "Custom software", detail: "CRMs, portals, and dashboards when the site is not enough." },
];

export const metadata = createMetadata({
  title: "Web Development in Rohtak | Ads House Haryana",
  description:
    "Ads House web development in Rohtak: fast Next.js websites, SEO architecture, and conversion design for brands in Haryana, Gurugram, Hisar, and Delhi NCR.",
  path: "/web-development",
  image: "/images/service-web.jpg",
  keywords: [
    "web development Rohtak",
    "website development Haryana",
    "Next.js agency Rohtak",
    "ads agency Rohtak",
  ],
});

export default function WebDevelopmentPage() {
  const faqs = webService?.faqs ?? [];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Web Development", path: "/web-development" },
          ]),
          webPageSchema({
            name: "Web Development Company in India",
            description:
              "Fast Next.js websites and custom software from Ads House, built to rank, load, and convert.",
            path: "/web-development",
          }),
          serviceSchema({
            name: "Web Development",
            description:
              "Fast, SEO-ready Next.js websites and custom software for Indian brands.",
            path: "/web-development",
            image: "/images/service-web.jpg",
          }),
          ...(faqs.length ? [faqSchema(faqs)] : []),
        ]}
      />
      <PageHero
        eyebrow="Web development"
        title="Websites and software that sell while campaigns run."
        description="This is the engineering practice: Next.js marketing sites, Core Web Vitals, SEO architecture, and custom tools. Digital marketing, the full service catalogue, and the marketplace each have their own page."
        image="/images/service-web.jpg"
        imageAlt="Web development by Ads House"
      />
      <PracticeNav />

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 md:grid-cols-2 md:px-8">
        <div>
          <SectionEyebrow>Build standard</SectionEyebrow>
          <h2 className="font-display text-4xl text-sky-dark md:text-5xl">
            A site is a salesperson, not a brochure.
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            {webService?.intro}
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Most marketing sites fail in the same places: slow pages, thin service copy, no
            tracking, and a contact path that dumps a raw form on sales. We build the site as the
            page the ad, the Google result, and the WhatsApp link all land on. Speed, schema,
            internal links, and a brief a salesperson can use are part of the first release, not a
            later SEO project.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">
              Start a web project
              <ArrowIcon />
            </ButtonLink>
            <ButtonLink href="/services/web-development" variant="ghost">
              Full website service
            </ButtonLink>
            <ButtonLink href="/work" variant="ghost">
              See work
            </ButtonLink>
          </div>
        </div>
        <div className="img-zoom relative h-[280px] overflow-hidden rounded-[2rem] border border-line md:h-[380px]">
          <MediaCover
            src="/images/service-software.jpg"
            alt="Custom software and dashboards by Ads House"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionEyebrow>What we ship</SectionEyebrow>
          <h2 className="max-w-3xl font-display text-4xl text-sky-dark md:text-5xl">
            Speed, search, and a conversion path — then the software around it.
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">
            A Next.js marketing site is the default when the job is to rank, load, and convert.
            Custom software starts when the team needs a CRM, a portal, a dashboard, or an
            internal tool the public site cannot carry. Both are scoped from the Rohtak studio
            and can sit next to SEO, ads, and AI agents after launch.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stack.map((item) => (
              <article key={item.label} className="rounded-2xl border border-line bg-card p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky">{item.label}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <SectionEyebrow>Engineering services</SectionEyebrow>
        <h2 className="mb-10 font-display text-4xl text-sky-dark">Websites and custom software.</h2>
        <ServiceCards items={webServices} />
        <p className="mt-8 text-sm text-muted">
          Need traffic after launch?{" "}
          <Link href="/digital-marketing" className="font-semibold text-sky hover:underline">
            Digital marketing
          </Link>{" "}
          sits on its own page.
        </p>
      </section>

      {faqs.length ? (
        <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
          <SectionEyebrow>Questions</SectionEyebrow>
          <h2 className="mb-8 font-display text-4xl text-sky-dark">Web development, answered.</h2>
          <FaqList items={faqs} />
        </section>
      ) : null}
      <CtaBand />
    </>
  );
}
