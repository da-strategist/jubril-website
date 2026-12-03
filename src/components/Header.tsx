"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-gray-900" aria-label={`${site.name}, home`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-gray-900 text-[13px] font-semibold text-white">
        {site.shortName}
      </span>
      <span className="text-[17px] font-semibold tracking-[-0.01em]">{site.name}</span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="print:hidden sticky top-0 z-40 bg-white/85 shadow-[0_1px_0_rgba(15,23,42,0.08)] backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`text-sm transition-colors hover:text-gray-900 ${
                isActive(item.href) ? "font-semibold text-gray-900" : "text-gray-700"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/work-with-me" className="rounded-full bg-accent px-[18px] py-2 text-sm font-medium text-white hover:bg-accent-hover">
            Work with me
          </Link>
        </nav>
        <button
          type="button"
          className="rounded-full p-2 text-gray-700 hover:bg-gray-100 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-gray-100 bg-white md:hidden">
          <div className="container-page flex flex-col py-3">
            {[...nav, { href: "/work-with-me", label: "Work with me" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`py-3 text-base ${isActive(item.href) ? "font-semibold text-gray-900" : "text-gray-700"}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
