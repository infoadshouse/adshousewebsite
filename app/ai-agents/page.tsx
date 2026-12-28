import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PracticeNav } from "@/components/PracticeNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { ArrowIcon, ButtonLink, SectionEyebrow } from "@/components/ui";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

const agents = [
  {
    title: "Lead qualification agent",
    body: "Answers new enquiries, asks the commercial questions, and hands sales a brief instead of a raw form dump.",
  },
  {
    title: "WhatsApp and inbox agent",
    body: "Keeps first response fast on the channels Indian buyers actually use, then routes hot leads to a human.",
  },
  {
    title: "Campaign ops agent",
    body: "Watches spend, landing-page issues, and creative fatigue so the media team sees problems before the week is gone.",
  },
  {
    title: "Support and FAQ agent",
    body: "Handles repeat questions on services, pricing process, and marketplace onboarding without sounding like a script.",
  },
  {
    title: "Reporting agent",
    body: "Turns ads, SEO, and CRM numbers into a weekly note leadership can read in five minutes.",
  },
  {
    title: "Internal knowledge agent",
    body: "Gives the team one place to pull offers, case proof, and process so proposals stay consistent.",
  },
];

const faqs = [
  {
    q: "Are these chatbots or working agents?",
    a: "We build agents with a job: qualify, route, report, or support. A widget that only says hello is not the brief.",
  },
  {
    q: "Do they replace the Ads House team?",
    a: "No. Agents handle speed and repetition. Strategists, media buyers, and engineers still own the commercial decisions.",
  },
  {
    q: "Can an agent sit on our current website?",
    a: "Yes. We can add agents to an existing site, a new Ads House build, WhatsApp, or internal tools.",
  },
];

export const metadata = createMetadata({
  title: "AI Agents for Marketing and Sales in India",
  description:
    "Ads House builds AI agents for lead qualification, WhatsApp follow-up, campaign ops, support, and reporting. Studio in Rohtak, work across India.",
  path: "/ai-agents",
  image: "/images/service-software.png",
  keywords: ["AI agents India", "AI marketing agents", "WhatsApp AI agent", "lead qualification AI"],
});

export default function AiAgentsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "AI Agents", path: "/ai-agents" },
          ]),
          webPageSchema({
            name: "AI Agents for Marketing and Sales in India",
            description:
              "Lead, support, and operations agents from Ads House that qualify enquiries and keep campaigns moving.",
            path: "/ai-agents",
          }),
          serviceSchema({
            name: "AI Agents",
            description:
              "AI agents for lead qualification, WhatsApp follow-up, campaign operations, support, and reporting.",
            path: "/ai-agents",
            image: "/images/service-software.png",
          }),
          faqSchema(faqs),
        ]}
      />
      <PageHero
        eyebrow="AI agents"
        title="Agents that qualify, follow up, and report — so the team can sell."
        description="Ads House builds AI agents around a commercial job: faster first response, cleaner briefs, and weekly numbers. Digital marketing, marketplace, and web development stay on their own pages."
        image="/images/service-software.png"
        imageAlt="AI agents and software by Ads House"
      />
      <PracticeNav />

      <section className="mx-auto max-w-7xl px-5 pb-8 md:px-8">
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact">
            Brief an agent
            <ArrowIcon />
          </ButtonLink>
          <ButtonLink href="/web-development" variant="ghost">
            Web development
          </ButtonLink>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        <SectionEyebrow>What we build</SectionEyebrow>
        <h2 className="max-w-3xl font-display text-4xl text-sky-dark md:text-5xl">
          Six agents. Each one has a job.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {agents.map((agent, index) => (
            <article key={agent.title} className="rounded-2xl border border-line bg-card p-7">
              <p className="font-display text-xl font-extrabold text-sky">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-2xl text-sky-dark">{agent.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{agent.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionEyebrow>How it fits</SectionEyebrow>
          <h2 className="max-w-3xl font-display text-4xl text-sky-dark md:text-5xl">
            Agents sit on top of the marketing, marketplace, and website work.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "After the ad click",
                body: "Digital marketing buys the visit. An agent qualifies the enquiry before it goes cold.",
              },
              {
                title: "On the website",
                body: "Web development ships the site. The agent answers, routes, and books without waiting on a form inbox.",
              },
              {
                title: "Inside operations",
                body: "Marketplace and campaign teams get summaries, reminders, and cleaner handoffs.",
              },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl border border-line bg-card p-7">
                <h3 className="font-display text-2xl text-sky-dark">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <SectionEyebrow>Questions</SectionEyebrow>
        <h2 className="mb-8 font-display text-4xl text-sky-dark">AI agents, scoped clearly.</h2>
        <FaqList items={faqs} />
      </section>
      <CtaBand />
    </>
  );
}
