import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import { officeAddressLines, siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: `How Ads House collects, uses, and protects enquiry data on ${siteConfig.url.replace("https://", "")}.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy", path: "/privacy" },
          ]),
          webPageSchema({
            name: "Privacy Policy",
            description: "Ads House privacy policy for website visitors and project enquiries.",
            path: "/privacy",
          }),
        ]}
      />
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        description="How we handle the information you share when you visit Ads House or start a project."
      />
      <article className="mx-auto max-w-3xl space-y-6 px-5 pb-24 text-muted md:px-8">
        <p>Last updated: 14 August 2026. Controller: {siteConfig.name}, {officeAddressLines().join(", ")}.</p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">What we collect</h2>
        <p>
          If you submit the project form, we collect your name, work email, phone, company, service
          interest, budget range, and the brief you write. Server logs may include IP address and
          browser type for security. If analytics is enabled, we use aggregated traffic data.
        </p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">How we use it</h2>
        <p>
          Enquiry data is used only to respond to your request, scope work, and — if we partner —
          deliver the engagement. We do not sell personal data. We do not run third-party ad
          retargeting from this form unless you later agree in a paid media brief.
        </p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">Marketplace accounts</h2>
        <p>
          If you create a creator, business, or agency account, we store the profile details you
          submit — name, email, city, niche, campaign briefs, applications, and messages needed to
          run the collaboration. That data is used to operate the marketplace, not sold as a
          contact list.
        </p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">Cookies and analytics</h2>
        <p>
          The site may use essential cookies to keep a session signed in. If analytics is enabled,
          we look at aggregated traffic such as pages visited and device type. We do not use the
          project form to build a third-party advertising audience unless you later agree that in
          a paid media brief.
        </p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">How long we keep it</h2>
        <p>
          Enquiry records are kept while we respond, scope, or deliver the work, and for a
          reasonable period after that for accounting and dispute handling. Marketplace account
          data stays while the account is active. You can ask us to correct or delete personal
          data that we are not required to keep.
        </p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">Who we share it with</h2>
        <p>
          We share enquiry or account data only with tools required to run the site, email, and
          hosting, or when the law requires it. We do not sell personal data. A paid engagement
          may require access to your ads, analytics, or website accounts; that access is used to
          deliver the agreed work.
        </p>
        <h2 className="font-display text-2xl font-bold text-sky-dark">Contact</h2>
        <p>
          Questions:{" "}
          <a className="text-sky hover:underline" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>{" "}
          or {siteConfig.phone}. Write from the email on the enquiry if you want a record updated
          or deleted. The studio is in {officeAddressLines().join(", ")}.
        </p>
      </article>
    </>
  );
}
