import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon, SectionEyebrow } from "@/components/ui";
import { practices } from "@/lib/practices";

export function PracticeHub() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24" id="practices">
      <div className="mb-10 max-w-3xl">
        <SectionEyebrow>Four ways in</SectionEyebrow>
        <h2 className="font-display text-4xl tracking-tight text-sky-dark md:text-5xl">
          Digital marketing, marketplace, web development, and AI agents — each with its own page.
        </h2>
        <p className="mt-4 text-lg text-muted">
          Pick the door that matches the job. Demand, creator ads, the website and software that
          convert that demand, or agents that keep the follow-up moving.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {practices.map((practice, index) => (
          <Reveal key={practice.href} delay={index * 70}>
            <Link
              href={practice.href}
              className="group grid overflow-hidden rounded-[1.6rem] border border-line bg-card shadow-[0_16px_40px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-1 hover:border-sky/50 md:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="img-zoom relative min-h-[180px] overflow-hidden md:min-h-[240px]">
                <Image
                  src={practice.image}
                  alt={practice.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sky">
                  {practice.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-3xl text-sky-dark group-hover:text-sky">
                  {practice.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{practice.short}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky">
                  Open {practice.title}
                  <ArrowIcon />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
