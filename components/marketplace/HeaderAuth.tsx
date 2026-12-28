"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/marketplace/client";

type Me = { id: string; name: string; email: string; role: string };

export function HeaderAuth({ compact = false }: { compact?: boolean }) {
  const [user, setUser] = useState<Me | null | undefined>(undefined);

  useEffect(() => {
    api<{ user: Me | null }>("/api/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => setUser(null));
  }, []);

  if (compact) {
    const href = user ? "/dashboard" : "/marketplace/login";
    const label = user ? `${user.name.split(" ")[0]} dashboard` : "Sign in";
    return (
      <Link
        href={href}
        aria-label={label}
        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#d4af37]/75 text-sky transition hover:border-[#f8edd2] hover:text-[#f8edd2] xl:h-9 xl:w-9 2xl:h-10 2xl:w-10"
      >
        <UserIcon />
      </Link>
    );
  }

  if (user === undefined) {
    return (
      <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-muted">…</span>
    );
  }

  if (user) {
    return (
      <Link
        href="/dashboard"
        className="text-[12px] font-bold uppercase tracking-[0.16em] text-sky-dark hover:text-sky"
      >
        {user.name.split(" ")[0]} · Dashboard
      </Link>
    );
  }

  return (
    <Link
      href="/marketplace/login"
      className="text-[12px] font-bold uppercase tracking-[0.16em] text-sky-dark hover:text-sky"
    >
      Sign in
    </Link>
  );
}

function UserIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="8" cy="5.4" r="2.3" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M3.4 13.2c.6-2.2 2.3-3.4 4.6-3.4s4 1.2 4.6 3.4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
