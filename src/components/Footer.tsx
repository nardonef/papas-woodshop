import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="on-dark bg-night text-[15px] text-night-text">
      <div className="px-page mx-auto grid max-w-[1240px] gap-10 py-16 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="font-serif text-[26px] leading-tight text-card">Papa&apos;s Woodshop</div>
          <p className="mt-3 max-w-[32ch]">Solid wood dining tables, built one at a time in {site.location}.</p>
          <p className="mt-3">Local pickup included · delivery for a fee</p>
        </div>
        <div>
          <h2 className="font-sans text-sm font-medium text-card">Get in touch</h2>
          <ul className="mt-3 flex flex-col gap-2">
            <li><a href={site.smsHref} className="hover:text-card">Text {site.phoneDisplay}</a></li>
            <li><a href={site.phoneHref} className="hover:text-card">Call {site.phoneDisplay}</a></li>
            <li><a href={site.emailHref} className="[overflow-wrap:anywhere] hover:text-card">{site.email}</a></li>
            {site.marketplaceUrl && <li><a href={site.marketplaceUrl} className="hover:text-card">Facebook Marketplace</a></li>}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-medium text-card">Pages</h2>
          <ul className="mt-3 flex flex-col gap-2">
            <li><Link href="/" className="hover:text-card">Home</Link></li>
            {navLinks.map(([href, label]) => (
              <li key={href}><Link href={href} className="hover:text-card">{label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
