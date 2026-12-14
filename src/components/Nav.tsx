"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { buttonClass } from "@/components/Button";
import { navLinks, site } from "@/lib/site";

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="relative border-b border-rule bg-paper">
      <div className="px-page mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="font-serif text-[19px] leading-none font-medium whitespace-nowrap min-[400px]:text-[22px]">Papa&apos;s Woodshop</span>
          <span className="hidden text-[13px] text-muted lg:inline">{site.location}</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] nav:flex">
          {navLinks.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
              className="whitespace-nowrap underline-offset-[6px] transition-colors duration-150 ease-out hover:text-rust aria-[current=page]:underline aria-[current=page]:decoration-rust aria-[current=page]:decoration-2"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={site.smsHref} aria-label="Text Papa" className={buttonClass("primary", "sm", "nav:hidden")}>
            Text<span className="max-[359px]:hidden"> Papa</span>
          </a>
          <a href={site.phoneHref} className="hidden text-[15px] whitespace-nowrap tabular-nums nav:block">{site.phoneDisplay}</a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg nav:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="px-page absolute inset-x-0 top-full z-20 border-b border-rule bg-paper pb-4 shadow-[0_8px_24px_rgba(0,0,0,0.06)] nav:hidden">
          {navLinks.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="flex h-12 items-center border-b border-rule text-[17px] aria-[current=page]:text-rust"
            >
              {label}
            </Link>
          ))}
          <a href={site.phoneHref} className="flex h-12 items-center text-[17px] tabular-nums">Call {site.phoneDisplay}</a>
        </nav>
      )}
    </header>
  );
}
