import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import { officeAddressLines, siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "Terms of Use",
  description: "Terms for using the Ads House website and submitting a project enquiry.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms", path: "/terms" },
          ]),
          webPageSchema({
            name: "Terms of Use",
            description: "Terms for using the Ads House website.",
            path: "/terms",
          }),
        ]}
      />
      <PageHero
        eyebrow="Legal"
        title="Terms of use"
        description="The ground rules for using adshouse.in and sending us a brief."
      />
      <article className="mx-auto max-w-3xl space-y-6 px-5 pb-24 text-muted md:px-8">
        <p>Last updated: 14 August 2026. Operated by {siteConfig.name}, {officeAddressLines().join(", ")}.</p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">The website</h2>
        <p>
          Content on this site is for information. Case studies and metrics describe client work,
          including the published campaign context, time period, baseline, and result. They are
          not a guarantee of the same result for every brand. Rankings on Google cannot be sold
          or guaranteed.
        </p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">Enquiries</h2>
        <p>
          Submitting a form is not a contract. A paid engagement starts only when both sides agree
          scope, fees, and terms in writing. Media spend, stock, and third-party tools are billed as
          agreed in that paperwork.
        </p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">Marketplace use</h2>
        <p>
          Creator, business, and agency accounts must use accurate profile and campaign details.
          You are responsible for the briefs you post, the applications you send, and the
          collaborations you agree. Ads House may remove a listing or account that is misleading,
          abusive, or used to spam other members.
        </p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">Intellectual property</h2>
        <p>
          Site copy, layout, and Ads House marks belong to {siteConfig.name} unless a page says
          otherwise. Client work shown in case studies remains the client’s brand. You may not
          copy the site or reuse campaign assets without permission.
        </p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">Acceptable use</h2>
        <p>
          Do not attempt to break the site, scrape accounts, submit false enquiries, or use the
          contact form or marketplace to send unsolicited commercial messages. We may refuse a
          brief or close an account that puts the studio, a client, or another member at risk.
        </p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">Liability</h2>
        <p>
          The website is provided as information and as a way to start a conversation. Rankings,
          reach, and revenue cannot be guaranteed from reading these pages. Paid work is governed
          by the written scope and fees agreed for that engagement, not by a case study or a
          blog post.
        </p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">Contact</h2>
        <p>
          Questions about these terms:{" "}
          <a className="text-sky hover:underline" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          . The studio is in {officeAddressLines().join(", ")}.
        </p>
      </article>
    </>
  );
}
