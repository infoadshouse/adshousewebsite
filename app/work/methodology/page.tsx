import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { measurementMethodology } from "@/lib/case-study-evidence";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "Case Study Measurement Methodology",
  description:
    "How Ads House publishes case studies: campaign context, time period, baseline, measurement rules, and measurable results.",
  path: "/work/methodology",
  keywords: ["case study methodology", "marketing results measurement", "Ads House case studies"],
});

export default function CaseStudyMethodologyPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: "Methodology", path: "/work/methodology" },
          ]),
          webPageSchema({
            name: measurementMethodology.title,
            description: measurementMethodology.intro,
            path: "/work/methodology",
          }),
        ]}
      />
      <PageHero
        eyebrow="Work"
        title="How we measure a published case study"
        description={measurementMethodology.intro}
      />
      <article className="mx-auto max-w-3xl space-y-10 px-5 pb-20 md:px-8">
        <p className="text-sm text-muted">
          {siteConfig.name} · Studio in {siteConfig.address.locality} · Updated {siteConfig.contentUpdated}
        </p>
        <section className="space-y-6">
          {measurementMethodology.rules.map((rule) => (
            <div key={rule.title}>
              <h2 className="font-display text-2xl font-bold text-sky-dark">{rule.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{rule.body}</p>
            </div>
          ))}
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold text-sky-dark">Metric definitions</h2>
          <p className="mt-3 leading-relaxed text-muted">
            These are the commercial definitions used on published work. A like is not a lead. A
            brochure download is not a site visit.
          </p>
          <dl className="mt-6 space-y-4">
            {measurementMethodology.definitions.map((item) => (
              <div key={item.term} className="rounded-2xl border border-line bg-card p-5 shadow-sm">
                <dt className="font-semibold text-sky-dark">{item.term}</dt>
                <dd className="mt-1 text-muted">{item.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
        <p className="leading-relaxed text-muted">
          Read the{" "}
          <Link href="/work" className="text-sky hover:underline">
            published case studies
          </Link>{" "}
          for the campaign, period, baseline, and result on each engagement. Metrics describe that
          engagement. They are not a guarantee for the next brand.
        </p>
      </article>
      <CtaBand />
    </>
  );
}
