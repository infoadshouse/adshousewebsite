import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { TestimonialBoard } from "@/components/sections/TestimonialBoard";
import { listTestimonials } from "@/lib/content";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { trustProof } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({
  title: "Ads House Reviews | Ads Agency in Rohtak & NCR",
  description:
    "Client stories for Ads House, an ads agency in Rohtak. Reviews from Rohtak, Gurugram, Hisar, Delhi NCR, and other towns across Haryana.",
  path: "/testimonials",
  image: "/images/about-team.jpg",
  keywords: ["Ads House testimonials", "ads agency Rohtak reviews", "marketing agency NCR reviews"],
});

export default async function TestimonialsPage() {
  const testimonials = await listTestimonials();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Testimonials", path: "/testimonials" },
          ]),
          itemListSchema({
            name: "Ads House client testimonials",
            path: "/testimonials",
            items: testimonials.map((item) => ({
              name: `${item.company}, ${item.location}`,
              path: "/testimonials",
            })),
          }),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Testimonials", href: "/testimonials" },
        ]}
      />
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-8 md:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky">Client results</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-sky-dark md:text-5xl">
          Brands around Delhi NCR, in their words
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Published client stories from {trustProof.line.toLowerCase()} around Delhi NCR. Filter
            by city or read the notes below.
        </p>
        <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-muted">
          <p>
            These notes come from operators who hired Ads House for a commercial result: more
            appointments, more walk-ins, cleaner leads, or a site that finally converts the ad
            click. They are not paid placements and they are not a promise that the next brand
            will see the same number. Read them for the job that was briefed — SEO, ads, the
            website, or a mix — and the city the work ran in.
          </p>
          <p>
            If a story matches your market, open the related case study or write the same kind of
            brief: the business, the city, and the number that has to move. A strategist from the
            Rohtak studio replies within one business day.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        {testimonials.length ? <TestimonialBoard items={testimonials} /> : <p className="text-muted">New stories will appear here.</p>}
      </section>
      <CtaBand />
    </>
  );
}
