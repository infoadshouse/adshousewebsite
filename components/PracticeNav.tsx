"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { practiceIsActive, practices } from "@/lib/practices";

export function PracticeNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Practice areas" className="mx-auto max-w-7xl px-5 pb-6 md:px-8">
      <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {practices.map((practice) => {
          const active = practiceIsActive(pathname, practice.href);
          return (
            <Link
              key={practice.href}
              href={practice.href}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] transition ${
                active
                  ? "border-[#d4af37] bg-[#d4af37]/15 text-[#f8edd2]"
                  : "border-line text-muted hover:border-sky hover:text-sky"
              }`}
            >
              {practice.title}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
