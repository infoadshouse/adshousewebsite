import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { MediaCover } from "@/components/MediaCover";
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
    image: "/images/agent-lead.jpg",
    imageAlt: "Sales reviewing a qualified enquiry brief",
  },
  {
    title: "WhatsApp and inbox agent",
    body: "Keeps first response fast on the channels Indian buyers actually use, then routes hot leads to a human.",
    image: "/images/agent-whatsapp.jpg",
    imageAlt: "WhatsApp conversation handled for a customer enquiry",
  },
  {
    title: "Campaign ops agent",
    body: "Watches spend, landing-page issues, and creative fatigue so the media team sees problems before the week is gone.",
    image: "/images/agent-campaign.jpg",
    imageAlt: "Campaign operations alerts for spend, pages, and creative",
  },
  {
    title: "Support and FAQ agent",
    body: "Handles repeat questions on services, pricing process, and marketplace onboarding without sounding like a script.",
    image: "/images/agent-support.jpg",
    imageAlt: "Support specialist answering repeat customer questions",
  },
  {
    title: "Reporting agent",
    body: "Turns ads, SEO, and CRM numbers into a weekly note leadership can read in five minutes.",
    image: "/images/agent-reporting.jpg",
    imageAlt: "Weekly marketing report for leadership",
  },
  {
    title: "Internal knowledge agent",
    body: "Gives the team one place to pull offers, case proof, and process so proposals stay consistent.",
    image: "/images/agent-knowledge.jpg",
    imageAlt: "Team searching internal offers and case proof",
  },
];

const customWork = [
  {
    title: "Your process",
    body: "We start from the job, the questions, and who owns the next step — bookings, follow-up, onboarding, or ops.",
  },
  {
    title: "Your tools",
    body: "The agent can sit on the website, WhatsApp, CRM, sheets, or the internal software your team already uses.",
  },
  {
    title: "Your team",
    body: "The agent handles the repeat work. A person still takes the commercial call and the exceptions.",
  },
];

const faqs = [
  {
    q: "Are these chatbots or working agents?",
    a: "We build agents with a job: qualify, route, report, or support. A widget that only says hello is not the brief.",
  },
  {
    q: "Do you only build the six agents on this page?",
    a: "No. Those are the jobs we ship most often. We also make custom AI agents for the work your team already does — the questions, tools, and handoff stay specific to your process.",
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
  title: "Custom AI Agents for Marketing and Sales in India",
  description:
    "Ads House builds custom AI agents for your team's work, plus lead qualification, WhatsApp follow-up, campaign ops, support, and reporting. Studio in Rohtak.",
  path: "/ai-agents",
  image: "/images/service-ai-agents.jpg",
  keywords: [
    "AI agents India",
    "custom AI agents",
    "AI marketing agents",
    "WhatsApp AI agent",
    "lead qualification AI",
  ],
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
            name: "Custom AI Agents for Marketing and Sales in India",
            description:
              "Custom AI agents from Ads House for the work your team does, plus lead, support, and operations agents that keep campaigns moving.",
            path: "/ai-agents",
          }),
          serviceSchema({
            name: "AI Agents",
            description:
              "Custom AI agents for a team's work, plus lead qualification, WhatsApp follow-up, campaign operations, support, and reporting.",
            path: "/ai-agents",
            image: "/images/service-ai-agents.jpg",
          }),
          faqSchema(faqs),
        ]}
      />
      <PageHero
        eyebrow="AI agents"
        title="Custom AI agents for the work your team actually does."
        description="Ads House builds agents around a commercial job: faster first response, cleaner briefs, and weekly numbers. We also make custom AI agents for your process, tools, and handoff. Digital marketing, marketplace, and web development stay on their own pages."
        image="/images/service-ai-agents.jpg"
        imageAlt="Custom AI agents for sales follow-up by Ads House"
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

      <section className="mx-auto max-w-7xl px-5 pb-4 md:px-8">
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          <p>
            An Ads House agent is specified like a hire: the questions it may ask, the tools it
            may touch, and the moment a person takes over. Lead qualification, WhatsApp follow-up,
            campaign ops, support, reporting, and internal knowledge are the jobs we ship most
            often. If your team’s work is different, we make a custom AI agent around that process.
          </p>
          <p>
            The brief starts with the delay you want gone. Enquiries that sit overnight. Repeat
            questions that pull a manager off the floor. A weekly report nobody has time to
            assemble. We map the handoff, connect the channels Indian buyers already use, and keep
            a human on the commercial call.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        <SectionEyebrow>What we build</SectionEyebrow>
        <h2 className="max-w-3xl font-display text-4xl text-sky-dark md:text-5xl">
          Six common jobs. Custom agents when the work is different.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {agents.map((agent, index) => (
            <article key={agent.title} className="overflow-hidden rounded-2xl border border-line bg-card">
              <div className="img-zoom relative h-44 overflow-hidden">
                <MediaCover src={agent.image} alt={agent.imageAlt} sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="p-7">
                <p className="font-display text-xl font-extrabold text-sky">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-2xl text-sky-dark">{agent.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{agent.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <SectionEyebrow>Custom agents</SectionEyebrow>
        <h2 className="max-w-3xl font-display text-4xl text-sky-dark md:text-5xl">
          We also make custom AI agents for your work.
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted">
          The six agents above cover the jobs most brands ask for. If the work is different —
          clinic follow-up, dealer support, inventory questions, or an internal ops queue — we
          spec an agent around that process.
        </p>
        <div className="img-zoom relative mt-8 h-[240px] overflow-hidden rounded-[2rem] border border-line md:h-[380px]">
          <MediaCover
            src="/images/agent-custom.jpg"
            alt="Team mapping a custom AI agent around a client workflow"
            sizes="100vw"
          />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {customWork.map((item) => (
            <article key={item.title} className="rounded-2xl border border-line bg-card p-7">
              <h3 className="font-display text-2xl text-sky-dark">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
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
