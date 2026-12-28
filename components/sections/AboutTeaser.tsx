import { MediaCover } from "@/components/MediaCover";
import { Reveal } from "@/components/Reveal";
import { ButtonLink, SectionEyebrow } from "@/components/ui";
import { trustProof } from "@/lib/data";

export function AboutTeaser() {
  return (
    <section className="bg-surface py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
        <Reveal>
          <div className="img-zoom relative min-h-[380px] overflow-hidden rounded-[2rem] border border-line shadow-sm lg:min-h-[520px]">
            <MediaCover
              src="/images/about-team.jpg"
              alt="Ads House team in Rohtak, Haryana — digital marketing agency serving India"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div>
            <SectionEyebrow>The agency</SectionEyebrow>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-sky-dark md:text-5xl">
              Built in Rohtak. Hired across India.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Ads House exists because most agencies sell activity. We sell outcomes. We work with
              {` ${trustProof.line.toLowerCase()} `}nationwide — brand, media, web, and product as
              one team — from a single studio in Rohtak, Haryana.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              We believe attention is rented. Preference is owned. Technology is how you scale both.
            </p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="ghost">
                Our story
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
