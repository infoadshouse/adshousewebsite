"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { HeaderAuth } from "@/components/marketplace/HeaderAuth";
import { services } from "@/lib/data";
import { navLinkIsActive, navLinks, siteConfig } from "@/lib/site";

const searchIndex = [
  ...navLinks.flatMap((link) => [
    { href: link.href, label: link.label, group: "Pages" },
    ...(link.children ?? [])
      .filter((child) => child.href !== link.href)
      .map((child) => ({ href: child.href, label: child.label, group: link.label })),
  ]),
  ...services.map((service) => ({
    href: `/services/${service.slug}`,
    label: service.title,
    group: "Services",
  })),
  { href: "/services", label: "Services", group: "Pages" },
  { href: "/about", label: "About", group: "Pages" },
  { href: "/locations", label: "Office", group: "Pages" },
  { href: "/insights", label: "Insights", group: "Pages" },
  { href: "/testimonials", label: "Testimonials", group: "Pages" },
].filter(
  (item, index, list) =>
    list.findIndex((entry) => entry.href === item.href && entry.label === item.label) === index,
);

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [indicator, setIndicator] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
    animate: false,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 769) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
    setSearchOpen(false);
    setQuery("");
  }

  useEffect(() => {
    document.body.style.overflow = open || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    searchRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return searchIndex.slice(0, 8);
    return searchIndex.filter((item) => item.label.toLowerCase().includes(needle)).slice(0, 8);
  }, [query]);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const updateIndicator = () => {
      const hovered = hoveredHref
        ? nav.querySelector<HTMLElement>(`[data-nav-item="${hoveredHref}"]`)
        : null;
      const active = hovered ?? nav.querySelector<HTMLElement>("[data-nav-active='true']");
      if (!active || nav.offsetParent === null) {
        setIndicator((prev) => ({ ...prev, ready: false, animate: false }));
        return;
      }
      const navBox = nav.getBoundingClientRect();
      const box = active.getBoundingClientRect();
      const pad = 2;
      setIndicator((prev) => ({
        left: box.left - navBox.left - pad,
        top: box.top - navBox.top - pad,
        width: box.width + pad * 2,
        height: box.height + pad * 2,
        ready: true,
        animate: prev.ready,
      }));
    };

    updateIndicator();
    const frame = window.requestAnimationFrame(() => {
      setIndicator((prev) => (prev.ready ? { ...prev, animate: true } : prev));
    });
    const observer = new ResizeObserver(updateIndicator);
    observer.observe(nav);
    window.addEventListener("resize", updateIndicator);
    void document.fonts?.ready.then(updateIndicator);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", updateIndicator);
    };
  }, [pathname, hoveredHref]);

  if (pathname.startsWith("/dashboard")) return null;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-2 pt-3 text-[var(--text)] min-[769px]:px-2 md:pt-4 lg:px-3 xl:px-5">
        <div
          className={`pointer-events-auto mx-auto flex h-[64px] max-w-[1440px] items-center justify-between gap-1.5 rounded-full border px-2 shadow-[0_18px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 md:h-[76px] lg:px-3 xl:gap-2 xl:px-4 2xl:gap-3 2xl:px-5 ${
            scrolled || open || searchOpen
              ? "border-[#d4af37]/75 bg-[#080808]/94 shadow-[0_22px_56px_rgba(0,0,0,0.58)]"
              : "border-[#d4af37]/55 bg-[#080808]/78"
          }`}
        >
          <Link href="/" className="relative z-50 min-w-0 shrink-0" aria-label="Ads House home — ads agency in India">
            <BrandMark priority header />
          </Link>

          <nav
            ref={navRef}
            className="relative hidden shrink-0 items-center gap-0 min-[769px]:flex 2xl:gap-1.5"
            aria-label="Primary"
            onMouseLeave={() => setHoveredHref(null)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setHoveredHref(null);
              }
            }}
          >
            <span
              aria-hidden
              className={`pointer-events-none absolute left-0 top-0 rounded-full border-[2.5px] border-[#d4af37] bg-transparent shadow-[0_0_18px_rgba(212,175,55,0.38)] will-change-transform ${
                indicator.ready ? "opacity-100" : "opacity-0"
              } ${
                indicator.animate
                  ? "transition-[transform,width,height,opacity] duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                  : ""
              }`}
              style={{
                width: indicator.width,
                height: indicator.height,
                transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
              }}
            />
            {navLinks.map((link) => {
              const active = navLinkIsActive(pathname, link.href);
              if (link.children?.length) {
                return (
                  <div key={link.href} className="group relative">
                    <Link
                      href={link.href}
                      data-nav-item={link.href}
                      data-nav-active={active ? "true" : undefined}
                      onMouseEnter={() => setHoveredHref(link.href)}
                      onFocus={() => setHoveredHref(link.href)}
                      className={`relative z-10 inline-flex items-center gap-0.5 rounded-full px-0.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.02em] transition-colors duration-300 lg:px-1 lg:py-2 lg:text-[11px] lg:tracking-[0.03em] xl:gap-1 xl:px-1.5 xl:text-[12px] xl:tracking-[0.06em] 2xl:px-3.5 2xl:py-2.5 2xl:text-[13px] 2xl:tracking-[0.12em] ${
                        active || hoveredHref === link.href
                          ? "text-[#f8edd2]"
                          : "text-[#e8d5a3] hover:text-[#f8edd2]"
                      }`}
                    >
                      {link.label}
                      <ChevronIcon />
                    </Link>
                    <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="min-w-[240px] rounded-2xl border border-[#d4af37]/35 bg-[#141210] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
                        {link.children.map((child) => (
                          <Link
                            key={`${link.href}-${child.href}-${child.label}`}
                            href={child.href}
                            className={`block rounded-xl px-3 py-2 text-sm ${
                              pathname === child.href
                                ? "bg-[#d4af37]/15 font-semibold text-sky"
                                : "text-[#e8d5a3] hover:bg-[#d4af37]/10 hover:text-[#f8edd2]"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-nav-item={link.href}
                  data-nav-active={active ? "true" : undefined}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  onFocus={() => setHoveredHref(link.href)}
                  className={`relative z-10 rounded-full px-0.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.02em] transition-colors duration-300 lg:px-1 lg:py-2 lg:text-[11px] lg:tracking-[0.03em] xl:px-1.5 xl:text-[12px] xl:tracking-[0.06em] 2xl:px-3.5 2xl:py-2.5 2xl:text-[13px] 2xl:tracking-[0.12em] ${
                    active || hoveredHref === link.href
                      ? "text-[#f8edd2]"
                      : "text-[#e8d5a3] hover:text-[#f8edd2]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-0.5 min-[769px]:flex xl:gap-1.5 2xl:gap-2">
            <SocialIconScroller compact />
            <HeaderAuth compact />
            <button
              type="button"
              aria-label="Search Ads House"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#1a1408] shadow-[0_8px_20px_rgba(212,175,55,0.28)] transition hover:brightness-110 xl:h-9 xl:w-9 2xl:h-10 2xl:w-10"
              style={{
                background: "linear-gradient(145deg, #f8edd2 0%, #e4c56a 42%, #d4af37 68%, #8d6b1f 100%)",
              }}
            >
              <SearchIcon />
            </button>
          </div>

          <div className="flex items-center gap-2 min-[769px]:hidden">
            <button
              type="button"
              aria-label="Search Ads House"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen(true)}
              className="relative z-50 inline-flex h-11 w-11 items-center justify-center rounded-full text-[#1a1408]"
              style={{
                background: "linear-gradient(145deg, #f8edd2 0%, #e4c56a 42%, #d4af37 68%, #8d6b1f 100%)",
              }}
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              className="relative z-50 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/70 bg-[#141210] text-sky"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">Menu</span>
              <span className="flex flex-col gap-1.5">
                <span
                  className={`block h-0.5 w-5 bg-sky transition ${open ? "translate-y-2 rotate-45" : ""}`}
                />
                <span className={`block h-0.5 w-5 bg-sky transition ${open ? "opacity-0" : ""}`} />
                <span
                  className={`block h-0.5 w-5 bg-sky transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-40 overflow-y-auto bg-[#080808] px-5 pb-10 pt-28 min-[769px]:hidden"
        >
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {navLinks.map((link) => {
              const active = navLinkIsActive(pathname, link.href);
              return (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={`block rounded-full border-2 px-5 py-3 text-lg font-bold uppercase tracking-[0.14em] ${
                      active
                        ? "border-[#d4af37] bg-transparent text-[#f8edd2]"
                        : "border-transparent bg-transparent text-[#e8d5a3]"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {link.children?.map((child) => (
                    <Link
                      key={`${link.href}-${child.href}-${child.label}`}
                      href={child.href}
                      className={`mt-2 ml-3 block px-5 py-2.5 text-sm ${
                        pathname === child.href ? "font-semibold text-sky" : "text-muted"
                      }`}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              );
            })}
          </nav>
          <div className="mt-8 flex flex-wrap gap-2">
            <IconCircle href={siteConfig.phoneHref} label={`Call ${siteConfig.phone}`}>
              <PhoneIcon />
            </IconCircle>
            <IconCircle href={`mailto:${siteConfig.email}`} label={`Email ${siteConfig.email}`}>
              <MailIcon />
            </IconCircle>
            <IconCircle href={siteConfig.social.instagram} label="Instagram" external magnify>
              <InstagramIcon />
            </IconCircle>
            <IconCircle href={siteConfig.social.linkedin} label="LinkedIn" external magnify>
              <LinkedInIcon />
            </IconCircle>
            <IconCircle href={siteConfig.social.x} label="X" external magnify>
              <XIcon />
            </IconCircle>
            <IconCircle href={siteConfig.social.threads} label="Threads" external magnify>
              <ThreadsIcon />
            </IconCircle>
            <IconCircle href={siteConfig.social.youtube} label="YouTube" external magnify>
              <YouTubeIcon />
            </IconCircle>
          </div>
          <Link
            href="/contact"
            className="btn-primary mt-8 inline-flex w-full items-center justify-center rounded-full px-6 py-4 text-sm font-bold uppercase tracking-[0.16em]"
          >
            Get in Touch
          </Link>
          <div className="mt-3 flex justify-center">
            <HeaderAuth />
          </div>
        </div>
      ) : null}

      {searchOpen ? (
        <div className="fixed inset-0 z-[60] bg-[#080808]/80 px-4 pt-28 backdrop-blur-sm md:pt-32">
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative mx-auto max-w-xl rounded-[1.5rem] border border-[#d4af37]/45 bg-[#141210] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const first = results[0];
                if (!first) return;
                setSearchOpen(false);
                router.push(first.href);
              }}
            >
              <label className="sr-only" htmlFor="site-search">
                Search Ads House
              </label>
              <div className="flex items-center gap-3 rounded-full border border-[#d4af37]/55 bg-[#0c0b09] px-4 py-2.5">
                <SearchIcon className="h-4 w-4 text-sky" />
                <input
                  ref={searchRef}
                  id="site-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search pages and services"
                  className="w-full bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-muted"
                />
              </div>
            </form>
            <ul className="mt-3 max-h-[50vh] overflow-y-auto">
              {results.length ? (
                results.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[#e8d5a3] hover:bg-[#d4af37]/10"
                      onClick={() => setSearchOpen(false)}
                    >
                      <span>{item.label}</span>
                      <span className="text-[11px] uppercase tracking-[0.16em] text-muted">{item.group}</span>
                    </Link>
                  </li>
                ))
              ) : (
                <li className="px-3 py-4 text-sm text-muted">No matching pages.</li>
              )}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}

function SocialIconScroller({ compact = false }: { compact?: boolean }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;

    const onWheel = (event: WheelEvent) => {
      if (node.scrollWidth <= node.clientWidth) return;
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      event.preventDefault();
      node.scrollLeft += event.deltaY;
    };

    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div
      ref={scrollerRef}
      role="list"
      aria-label="Social media icons"
      className={`flex shrink-0 snap-x snap-mandatory items-center overflow-x-auto overflow-y-hidden scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
        compact
          ? "w-[4.75rem] gap-0.5 xl:w-[7.5rem] xl:gap-1.5 2xl:w-[8.5rem] 2xl:gap-2"
          : "w-[8rem] gap-2"
      }`}
    >
      <span role="listitem" className="snap-start">
        <IconCircle href={siteConfig.social.instagram} label="Instagram" external compact={compact}>
          <InstagramIcon />
        </IconCircle>
      </span>
      <span role="listitem" className="snap-start">
        <IconCircle href={siteConfig.social.linkedin} label="LinkedIn" external compact={compact}>
          <LinkedInIcon />
        </IconCircle>
      </span>
      <span role="listitem" className="snap-start">
        <IconCircle href={siteConfig.social.youtube} label="YouTube" external compact={compact}>
          <YouTubeIcon />
        </IconCircle>
      </span>
      <span role="listitem" className="snap-start">
        <IconCircle href={siteConfig.social.x} label="X" external compact={compact}>
          <XIcon />
        </IconCircle>
      </span>
      <span role="listitem" className="snap-start">
        <IconCircle href={siteConfig.social.threads} label="Threads" external compact={compact}>
          <ThreadsIcon />
        </IconCircle>
      </span>
      <span role="listitem" className="snap-start">
        <IconCircle href={siteConfig.phoneHref} label={`Call ${siteConfig.phone}`} compact={compact}>
          <PhoneIcon />
        </IconCircle>
      </span>
      <span role="listitem" className="snap-start">
        <IconCircle href={`mailto:${siteConfig.email}`} label={`Email ${siteConfig.email}`} compact={compact}>
          <MailIcon />
        </IconCircle>
      </span>
    </div>
  );
}

function IconCircle({
  href,
  label,
  external,
  magnify,
  compact,
  children,
}: {
  href: string;
  label: string;
  external?: boolean;
  magnify?: boolean;
  compact?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "me noreferrer" } : {})}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-[#d4af37]/75 text-sky transition duration-300 ease-out hover:border-[#f8edd2] hover:text-[#f8edd2] ${
        compact ? "h-7 w-7 xl:h-9 xl:w-9 2xl:h-10 2xl:w-10" : "h-10 w-10"
      } ${
        magnify
          ? "hover:z-10 hover:scale-125 hover:shadow-[0_0_18px_rgba(212,175,55,0.35)] motion-reduce:hover:scale-100"
          : ""
      }`}
    >
      {children}
    </a>
  );
}

function ChevronIcon() {
  return (
    <svg className="h-2.5 w-2.5" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="7" cy="7" r="4.2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.2 10.2 13.4 13.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M3.2 2.4c.3-.3.8-.4 1.2-.2l1.8 1c.4.2.6.6.5 1.1L6.4 6c1.2 2 2.6 3.4 4.6 4.6l1.7-.3c.4-.1.9.1 1.1.5l1 1.8c.2.4.1.9-.2 1.2l-1 1c-.4.4-1 .5-1.5.3C7.6 13.8 2.2 8.4 1.1 3.9c-.2-.6 0-1.2.3-1.5l1.8-1Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden>
      <rect x="2" y="3.5" width="12" height="9" rx="1.4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M3 4.5 8 8.4 13 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function InstagramIcon() {
  const gradientId = useId();
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" aria-hidden>
      <defs>
        <radialGradient id={gradientId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" fill={`url(#${gradientId})`} />
      <circle cx="12" cy="12" r="4.4" fill="none" stroke="#fff" strokeWidth="1.7" />
      <circle cx="17.4" cy="6.6" r="1.15" fill="#fff" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" aria-hidden>
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        fill="#fff"
        d="M7.1 9.3H4.8V19h2.3V9.3ZM6 4.8a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7ZM19.2 19h-2.3v-5.1c0-1.5-.6-2.2-1.7-2.2-1.2 0-1.9.8-1.9 2.2V19H11V9.3h2.2v1.3c.5-.9 1.5-1.6 2.9-1.6 2.1 0 3.1 1.3 3.1 3.8V19Z"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#fff" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

function ThreadsIcon() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="#fff" aria-hidden>
      <path d="M16.3 11.3c-.1-2.4-1.5-3.9-3.9-3.9-2.8 0-4.4 2-4.4 5.4s1.6 5.4 4.4 5.4c2 0 3.2-.9 3.8-2.3.2.8.3 1.6.3 2.3 0 3.6-2 5.4-5.1 5.4-1.5 0-2.8-.4-3.8-1.1l-.7 1.6c1.2.8 2.8 1.3 4.5 1.3 3.9 0 6.6-2.3 6.6-6.9v-2.3c1 .6 1.7 1.6 2.1 2.8l1.7-.6c-.6-1.6-1.6-3-3-3.7.1-.6.1-1.3 0-1.9h-1.7c.1.4.1.9.1 1.3 0 .4 0 .8-.1 1.1h-.8Zm-3.9 6.4c-1.9 0-3-1.5-3-3.9s1.1-3.9 3-3.9c1.8 0 2.7 1.1 2.9 2.6-.8.3-1.4 1-1.4 1.8 0 .8.6 1.6 1.5 1.8-.4 1-1.3 1.6-3 1.6Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#FF0000"
        d="M23.5 7.2a3 3 0 0 0-2.1-2.1C19.5 4.6 12 4.6 12 4.6s-7.5 0-9.4.5A3 3 0 0 0 .5 7.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-4.8Z"
      />
      <path fill="#fff" d="M9.75 15.02V8.98L15.5 12l-5.75 3.02Z" />
    </svg>
  );
}
