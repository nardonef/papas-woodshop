"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { buttonClass } from "@/components/Button";
import { navLinks, site } from "@/lib/site";

export function Nav({ onHero = false }: { onHero?: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const accent = onHero ? { border: "border-gold", text: "text-gold" } : { border: "border-brass", text: "text-brass" };
  const linkCls = (href: string) =>
    `whitespace-nowrap border-b-2 pb-1 transition-colors duration-150 ease-out ${path === href ? accent.border : "border-transparent"}`;

  return (
    <header className={`relative ${onHero ? "on-dark text-cream" : "border-b border-line"}`}>
      <div className="px-page flex items-center justify-between gap-4 py-5">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-serif text-[20px] font-medium sm:text-[24px]">Papa&apos;s Woodshop</span>
          <span className={`mt-1 text-[13px] ${onHero ? "text-gold" : "text-muted"}`}>Handcrafted furniture</span>
        </Link>
        <nav className="hidden gap-[clamp(16px,2vw,32px)] text-[15px] font-medium nav:flex">
          {navLinks.map(([href, label]) => (
            <Link key={href} href={href} className={linkCls(href)}>{label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          {onHero ? (
            <span className="hidden nav:block">
              <Link href="/contact" className={buttonClass("outlineGold", "whitespace-nowrap")}>Commission a table</Link>
            </span>
          ) : (
            <a href={site.phoneHref} className="hidden text-[15px] font-medium whitespace-nowrap tabular-nums sm:block">{site.phoneDisplay}</a>
          )}
          <button
            type="button"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center nav:hidden"
          >
            <span className="flex w-5 flex-col gap-[5px]">
              <span className="h-[1.5px] bg-current" />
              <span className="h-[1.5px] bg-current" />
              <span className="h-[1.5px] bg-current" />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav
          className={`px-page absolute inset-x-0 top-full z-20 flex flex-col border-t border-line text-[15px] font-medium shadow-xl nav:hidden ${
            onHero ? "on-dark bg-green-deep" : "bg-cream"
          }`}
        >
          {navLinks.map(([href, label]) => (
            <Link key={href} href={href} className={`border-b border-line/40 py-4 ${path === href ? accent.text : ""}`}>
              {label}
            </Link>
          ))}
          <Link href="/contact" className="border-b border-line/40 py-4">Commission a table</Link>
          <a href={site.phoneHref} className={`py-4 ${accent.text}`}>Call or text {site.phoneDisplay}</a>
        </nav>
      )}
    </header>
  );
}
