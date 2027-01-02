import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { MediaCover } from "@/components/MediaCover";
import { Breadcrumbs } from "@/components/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import Link from "next/link";
import { ButtonLink } from "@/components/ui";
import { getCaseStudyBySlug } from "@/lib/content";
import { services } from "@/lib/data";
import { breadcrumbSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import { absoluteMediaUrl, siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const item = await getCaseStudyBySlug(slug);
  if (!item) return {};
  return createMetadata({
    title: `${item.client} case study: ${item.metric} ${item.metricLabel}`,
    description: item.result.slice(0, 155),
    path: `/work/${item.slug}`,
    image: item.image,
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const item = await getCaseStudyBySlug(slug);
  if (!item) notFound();

  const evidence = [
    { label: "Time period", value: item.period },
    { label: "Campaign context", value: item.campaignContext },
    { label: "Baseline", value: item.baseline },
    { label: "How it was measured", value: item.measurement },
  ].filter((row) => row.value);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: item.client, path: `/work/${item.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: item.title,
            about: item.client,
            image: absoluteMediaUrl(item.image),
            url: `${siteConfig.url}/work/${item.slug}`,
            creator: { "@id": `${siteConfig.url}/#organization` },
            temporalCoverage: item.period || item.year,
            description: item.result,
          },
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Work", href: "/work" },
          { name: item.client, href: `/work/${item.slug}` },
        ]}
      />
      <article className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <header className="pt-8">
          <p className="text-xs uppercase tracking-[0.22em] text-sky">
            {item.industry} · {item.location} · {item.periodLabel || item.year}
          </p>
          <p className="mt-2 text-sm text-muted">
            By {siteConfig.name} · Founded {siteConfig.foundingYear} · {siteConfig.address.locality}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-sky-dark md:text-6xl">
            {item.title}
          </h1>
          <p className="mt-6 font-display text-5xl font-extrabold text-sky">{item.metric}</p>
          <p className="text-sm uppercase tracking-widest text-muted">{item.metricLabel}</p>
        </header>

        <div className="img-zoom relative mt-10 h-[280px] overflow-hidden rounded-[2rem] border border-line shadow-sm md:h-[520px]">
          <MediaCover
            src={item.image}
            alt={`${item.client} campaign visual produced by Ads House`}
            sizes="100vw"
            priority
          />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {item.stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-line bg-card p-6 shadow-sm">
              <p className="font-display text-3xl font-extrabold text-sky">{stat.value}</p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        {evidence.length ? (
          <section className="mt-12 rounded-[2rem] border border-line bg-card p-7 shadow-sm md:p-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-sky">Published evidence</p>
                <h2 className="mt-2 font-display text-3xl font-bold text-sky-dark">
                  Context, period, baseline, and measurement
                </h2>
              </div>
              <Link href="/work/methodology" className="text-sm font-semibold text-sky hover:underline">
                Read the measurement methodology →
              </Link>
            </div>
            <dl className="mt-8 grid gap-6 md:grid-cols-2">
              {evidence.map((row) => (
                <div key={row.label}>
                  <dt className="text-xs uppercase tracking-[0.2em] text-sky">{row.label}</dt>
                  <dd className="mt-2 leading-relaxed text-muted">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        {item.comparisons.length ? (
          <section className="mt-10 overflow-hidden rounded-[2rem] border border-line bg-card shadow-sm">
            <div className="border-b border-line px-7 py-5">
              <h2 className="font-display text-2xl font-bold text-sky-dark">Baseline and measurable results</h2>
              <p className="mt-2 text-sm text-muted">
                Same metric, starting condition, and published result for this engagement.
              </p>
            </div>
            <div className="grid gap-4 p-5 md:hidden">
              {item.comparisons.map((row) => (
                <div key={row.metric} className="rounded-2xl border border-line bg-surface p-5">
                  <p className="font-semibold text-sky-dark">{row.metric}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">Baseline</p>
                  <p className="mt-1 text-sm text-muted">{row.baseline}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">Result</p>
                  <p className="mt-1 font-semibold text-sky">{row.result}</p>
                </div>
              ))}
            </div>
            <div className="hidden overflow-x-auto md:block">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-surface text-xs uppercase tracking-[0.16em] text-muted">
                  <tr>
                    <th className="px-7 py-3 font-semibold">Metric</th>
                    <th className="px-7 py-3 font-semibold">Baseline</th>
                    <th className="px-7 py-3 font-semibold">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {item.comparisons.map((row) => (
                    <tr key={row.metric} className="border-t border-line">
                      <td className="px-7 py-4 font-semibold text-sky-dark">{row.metric}</td>
                      <td className="px-7 py-4 text-muted">{row.baseline}</td>
                      <td className="px-7 py-4 font-semibold text-sky">{row.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <section className="rounded-3xl border border-line bg-card p-7 shadow-sm">
            <h2 className="text-xs uppercase tracking-[0.2em] text-sky">Challenge</h2>
            <p className="mt-3 leading-relaxed text-muted">{item.challenge}</p>
          </section>
          <section className="rounded-3xl border border-line bg-card p-7 shadow-sm">
            <h2 className="text-xs uppercase tracking-[0.2em] text-sky">Solution</h2>
            <p className="mt-3 leading-relaxed text-muted">{item.solution}</p>
          </section>
          <section className="rounded-3xl border border-line bg-card p-7 shadow-sm">
            <h2 className="text-xs uppercase tracking-[0.2em] text-sky">Result</h2>
            <p className="mt-3 leading-relaxed text-muted">{item.result}</p>
          </section>
        </div>

        <div className="mx-auto mt-14 max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
          {item.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <p className="mt-10 text-sm text-muted">
          Services:{" "}
          {item.services.map((name, index) => {
            const match = services.find((service) => service.title === name);
            return (
              <span key={name}>
                {index > 0 ? " · " : null}
                {match ? (
                  <Link href={`/services/${match.slug}`} className="text-sky hover:underline">
                    {name}
                  </Link>
                ) : (
                  name
                )}
              </span>
            );
          })}
        </p>
        <p className="mt-4 text-sm text-muted">
          Figures describe this engagement. They are not a guarantee for the next brand.{" "}
          <Link href="/work/methodology" className="text-sky hover:underline">
            How Ads House measures published work
          </Link>
          .
        </p>
        <div className="mt-8">
          <ButtonLink href="/contact">Start a similar project</ButtonLink>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
