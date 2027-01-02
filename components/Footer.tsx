import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { services, trustProof } from "@/lib/data";
import { locations } from "@/lib/locations";
import { navLinks, officeAddressLines, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-8 border-t border-line bg-navy pb-24 text-[var(--text)] md:pb-10">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-5 md:px-8">
        <div>
          <BrandMark variant="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/80">
            Ads House is a digital marketing and ads agency in India, trusted by{" "}
            {trustProof.line.toLowerCase()}.
            SEO, Google Ads, branding, websites, and an Influencer Marketplace — from our studio in
            Rohtak, Haryana.
          </p>
          <p className="mt-4 text-sm text-white">
            {officeAddressLines().join(", ")}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-sky">Explore</p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/80 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="text-sm text-white/80 hover:text-white">
                Services
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-sm text-white/80 hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/locations" className="text-sm text-white/80 hover:text-white">
                Office
              </Link>
            </li>
            <li>
              <Link href="/testimonials" className="text-sm text-white/80 hover:text-white">
                Testimonials
              </Link>
            </li>
            <li>
              <Link href="/work/methodology" className="text-sm text-white/80 hover:text-white">
                Case study methodology
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-sky">Services</p>
          <ul className="mt-4 space-y-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm text-white/80 hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-sky">Office</p>
          <ul className="mt-4 space-y-2">
            {locations.map((location) => (
              <li key={location.slug}>
                <Link
                  href={`/locations/${location.slug}`}
                  className="text-sm text-white/80 hover:text-white"
                >
                  Ads agency in {location.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-sky">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-white">
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a href={siteConfig.phoneHref} className="hover:text-white">
                {siteConfig.phone}
              </a>
            </li>
            <li>
              {officeAddressLines().map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <a href={siteConfig.social.instagram} className="text-white/80 hover:text-white" rel="me noreferrer" target="_blank">
              Instagram
            </a>
            <a href={siteConfig.social.linkedin} className="text-white/80 hover:text-white" rel="me noreferrer" target="_blank">
              LinkedIn
            </a>
            <a href={siteConfig.social.x} className="text-white/80 hover:text-white" rel="me noreferrer" target="_blank">
              X
            </a>
            <a href={siteConfig.social.threads} className="text-white/80 hover:text-white" rel="me noreferrer" target="_blank">
              Threads
            </a>
            <a href={siteConfig.social.youtube} className="text-white/80 hover:text-white" rel="me noreferrer" target="_blank">
              YouTube
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-white/70 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Ads House. All rights reserved. Made in India.</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/feed.xml" className="hover:text-white">
              RSS
            </Link>
            <span>Ads House · ads agency · Rohtak</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
