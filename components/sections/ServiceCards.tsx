import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import type { Service } from "@/lib/data";
import { serviceThemes } from "@/lib/service-themes";

export function ServiceCards({
  items,
  hrefFor,
}: {
  items: Service[];
  hrefFor?: (service: Service) => string;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((service, index) => {
        const theme = serviceThemes[service.slug] ?? serviceThemes["brand-building"];
        const href = hrefFor?.(service) ?? `/services/${service.slug}`;
        return (
          <Reveal key={service.slug} delay={index * 60}>
            <Link
              href={href}
              className="group block rounded-[1.4rem] border border-line bg-card shadow-[0_12px_36px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-sky/45"
            >
              <div className="img-zoom relative h-48 overflow-hidden rounded-t-[1.4rem]">
                <Image
                  src={service.image}
                  alt={`${service.title} by Ads House`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="relative z-10 -mt-5 flex items-end gap-3 px-5">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm ${theme.wrap}`}
                >
                  {theme.icon}
                </span>
                <p className={`mb-1.5 text-[11px] font-bold uppercase tracking-[0.16em] ${theme.text}`}>
                  {service.title}
                </p>
              </div>
              <div className="px-5 pb-6 pt-3">
                <h3 className="font-display text-xl font-bold text-sky-dark group-hover:text-sky">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{service.outcome}</p>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
