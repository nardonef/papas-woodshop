import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { InquiryForm } from "@/components/InquiryForm";
import { Nav } from "@/components/Nav";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

const ways = [
  { href: site.smsHref, label: "Text", value: site.phoneDisplay, note: "Send a photo of your space" },
  { href: site.phoneHref, label: "Call", value: site.phoneDisplay, note: "" },
  { href: site.emailHref, label: "Email", value: site.email, note: "" },
  ...(site.marketplaceUrl ? [{ href: site.marketplaceUrl, label: "Facebook Marketplace", value: "Current listings", note: "" }] : []),
];

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main" className="px-page mx-auto grid max-w-[1240px] items-start gap-12 pt-16 pb-section sm:pt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 text-[clamp(40px,5vw,60px)] leading-[1.05] tracking-[-0.02em]">Tell Papa about your room</h1>
          <p className="mt-5 text-lg text-ink-2">
            A few details is all it takes to start. He&apos;ll call or write back within a day or two with questions and a quote. No
            obligation.
          </p>
          <ul className="mt-8 overflow-hidden rounded-2xl border border-rule-strong bg-card">
            {ways.map((w) => (
              <li key={w.label} className="border-rule not-last:border-b">
                <a href={w.href} className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors duration-150 hover:bg-raised">
                  <span className="min-w-0">
                    <span className="block text-[13px] text-muted">{w.label}</span>
                    <span className="block font-serif text-[22px] leading-snug tabular-nums [overflow-wrap:anywhere]">{w.value}</span>
                    {w.note && <span className="block text-sm text-ink-2">{w.note}</span>}
                  </span>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" className="flex-none text-ink-2 transition-transform duration-150 group-hover:translate-x-0.5">
                    <path d="M3 9h12M10 4l5 5-5 5" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-ink-2">{site.location}. Local pickup included; delivery available for an additional fee.</p>
        </div>
        <div className="rounded-2xl border border-rule-strong bg-card p-6 sm:p-10">
          <InquiryForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
