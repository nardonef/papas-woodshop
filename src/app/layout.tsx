import type { Metadata } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const newsreader = Newsreader({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-newsreader" });
const instrument = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-instrument" });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000",
  ),
  title: { default: `${site.name} · Hand-picked wood dining tables`, template: `%s · ${site.name}` },
  description:
    "Dining tables made from hand-picked wood, hand-built one at a time in Poughquag, NY. In-stock tables and built-to-order commissions.",
  openGraph: { images: ["/photos/round-windsor.jpg"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${instrument.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only rounded-lg bg-ink px-4 py-2 text-card focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
