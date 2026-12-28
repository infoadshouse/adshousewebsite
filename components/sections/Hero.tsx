import { MediaCover } from "@/components/MediaCover";
import Link from "next/link";
import { ArrowIcon, ButtonLink } from "@/components/ui";
import { listTestimonials } from "@/lib/content";
import { trustProof } from "@/lib/data";

export async function Hero() {
  const testimonials = await listTestimonials();
  return (
    <section className="relative isolate overflow-hidden pt-24 md:pt-28">
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover brightness-[0.42] contrast-125 saturate-[0.35] sepia-[0.55]"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
      >
        <source src="/herovedio.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808]/92 via-[#080808]/80 to-[#080808]/58 md:via-[#080808]/64 md:to-[#080808]/40" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080808]/50 via-transparent to-[#080808]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_40%_at_88%_36%,rgba(212,175,55,0.24),transparent_62%)]" />
      <div className="hero-blob -left-16 top-24 h-72 w-72 bg-sky/20" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-10 md:px-8 md:pb-12">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.72fr)] lg:gap-10">
          <div className="max-w-3xl">
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.28em] text-sky">
              Studio in Rohtak · Work across India
            </p>
            <p className="mb-2 font-display text-2xl tracking-[0.18em] text-[#e8d5a3] sm:text-3xl lg:text-4xl">
              Ads House
            </p>
            <h1 className="font-display text-[2.15rem] leading-[0.95] text-[var(--text)] sm:text-5xl lg:text-[3.6rem] xl:text-[4.1rem]">
              Digital marketing & ads agency in India
            </h1>
            <p className="mt-3 font-display text-2xl leading-tight text-[var(--text)] sm:text-3xl lg:text-4xl">
              We Build <span className="text-gradient">Brands.</span>
              <br />
              <span className="relative inline-block">
                We Drive <span className="text-gradient">Growth.</span>
                <svg
                  className="absolute -bottom-1.5 left-0 w-full text-sky"
                  viewBox="0 0 320 14"
                  fill="none"
                  aria-hidden
                >
                  <defs>
                    <linearGradient id="wave" x1="0" x2="320" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#f6e7c1" />
                      <stop offset="0.5" stopColor="#d4af37" />
                      <stop offset="1" stopColor="#8d6b1f" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M2 9 C 40 2, 70 13, 110 8 S 180 2, 220 9 280 14, 318 7"
                    stroke="url(#wave)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text)]/80 md:text-base">
              We run SEO, Google Ads, Meta ads, branding, and high-performance websites for Indian
              brands nationwide. The team sits in Rohtak, Haryana — in-person when you want it, metro-grade
              work everywhere else.
            </p>
            <p className="mt-2 max-w-xl text-sm">
              <Link href="/locations/rohtak" className="font-semibold text-sky hover:underline">
                Ads agency in Rohtak
              </Link>
              <span className="text-[var(--text)]/70"> — our only office.</span>
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ButtonLink href="/contact" className="w-full sm:w-auto">
                Start a Project
                <ArrowIcon />
              </ButtonLink>
              <ButtonLink href="/work" variant="ghost" className="w-full sm:w-auto">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sky/40 text-sky">
                  <svg className="h-3 w-3" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
                    <path d="M3.2 1.6v8.8L10.4 6 3.2 1.6Z" />
                  </svg>
                </span>
                Explore Our Work
              </ButtonLink>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex -space-x-3">
                {testimonials.slice(0, 5).map((person) => (
                  <span
                    key={person.name}
                    className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#d4af37]/70 shadow-sm"
                  >
                    <MediaCover src={person.image} alt={person.name} sizes="40px" />
                  </span>
                ))}
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#d4af37]/70 bg-sky text-[10px] font-bold shadow-sm">
                  {trustProof.display}
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text)]">{trustProof.trustLine}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
                  <span className="tracking-tight text-sky">★★★★★</span>
                  <span className="font-semibold text-[var(--text)]">4.9/5</span>
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[250px] sm:max-w-[270px] lg:max-w-[286px] xl:max-w-[300px] lg:justify-self-end">
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 h-[118%] w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(248,237,210,0.38)_0%,rgba(212,175,55,0.28)_36%,transparent_72%)] blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-[46%] h-[78%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,244,214,0.34)_0%,rgba(212,175,55,0.18)_48%,transparent_74%)] blur-2xl"
            />
            <div className="relative mx-auto [perspective:1200px]">
              <div className="relative origin-center lg:[transform:rotateY(-10deg)_rotateX(4deg)]">
                <span
                  aria-hidden
                  className="absolute -left-[3px] top-[18%] h-8 w-[3px] rounded-l-[2px] bg-[#5a5140]"
                />
                <span
                  aria-hidden
                  className="absolute -left-[3px] top-[28%] h-12 w-[3px] rounded-l-[2px] bg-[#5a5140]"
                />
                <span
                  aria-hidden
                  className="absolute -left-[3px] top-[40%] h-12 w-[3px] rounded-l-[2px] bg-[#5a5140]"
                />
                <span
                  aria-hidden
                  className="absolute -right-[3px] top-[30%] h-16 w-[3px] rounded-r-[2px] bg-[#5a5140]"
                />
                <div
                  className="relative rounded-[2.7rem] p-[10px] shadow-[0_32px_80px_rgba(0,0,0,0.62)]"
                  style={{
                    background:
                      "linear-gradient(155deg, #4a4334 0%, #1a1712 26%, #0b0a08 58%, #2c271c 100%)",
                    boxShadow:
                      "inset 0 1px 0 rgba(248,237,210,0.28), inset 0 0 0 1px rgba(212,175,55,0.28), 0 32px 80px rgba(0,0,0,0.62)",
                  }}
                >
                  <div className="relative overflow-hidden rounded-[2.15rem] bg-black">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute left-1/2 top-[9px] z-20 flex h-[22px] w-[92px] -translate-x-1/2 items-center justify-end rounded-full bg-[#050505] pr-2.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#1b2a44]" />
                    </div>
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-black/40 to-transparent"
                    />
                    <video
                      className="aspect-[9/16] h-auto w-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      aria-label="Ads House brand film"
                    >
                      <source src="/989067028_1798443917215382.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                    <div
                      aria-hidden
                      className="pointer-events-none absolute bottom-[8px] left-1/2 z-20 h-[4px] w-[96px] -translate-x-1/2 rounded-full bg-white/80"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-[2.15rem] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
