import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Ordering" };

const steps = [
  ["Tell Papa about your room", "Text, call, or send the inquiry form or a plan from the table builder. Room size and how many you seat is enough to start."],
  ["Get a quote", "Free, and usually the same day."],
  ["Reserve with half down", "The deposit holds the wood and your spot on the bench. Papa gives you a real finish date."],
  ["Papa builds it", "Usually 6 to 10 weeks, depending on the wood in the shop and the tables ahead of yours."],
  ["Pickup or delivery", "Pay the balance when the table is ready. Pickup in Poughquag is included; delivery is extra, based on distance."],
];

const notes = [
  ["What's included", "Design conversation, hand-picked wood, traditional joinery, hand-rubbed finish, and local pickup in Poughquag."],
  ["What moves the price", "Overall size and top thickness, base style, a painted base, a matching bench, and delivery distance."],
];

const faq = [
  ["How long does a table take?", "Usually 6 to 10 weeks from deposit. It depends on the wood already in the shop and how many tables are ahead of yours. Papa will give you a real date when you order, not a guess."],
  ["Do you deliver?", "Local pickup in Poughquag is included. Delivery within the Hudson Valley, NYC, and nearby Connecticut is available for an additional fee based on distance. Papa brings the table in and sets it where you want it."],
  ["What wood is it, exactly?", "Solid wood that Papa picks board by board. Species varies from table to table; Papa can tell you exactly what a specific table is made from."],
  ["How do I care for it?", "Wipe with a damp cloth, dry it, and skip harsh cleaners. Use trivets under hot pans. Once a year or so, a light coat of the same oil finish brings it back. Papa will send you home with instructions and can supply the oil."],
  ["Can you match a size or a chair I already have?", "Yes. Send room measurements, how many you seat day-to-day and at a holiday, and photos of your chairs. Height, overhang and leg placement are worked out to fit them."],
  ["Do you make benches or other pieces?", "Matching benches, yes. Other pieces from the same wood are occasionally possible; ask."],
];

export default function PricingPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PageHeader eyebrow="Ordering" title="How a commission works">
          Every table is quoted individually because the size, the base and the boards on hand all move the number. Here&apos;s how it
          goes from first message to your dining room.
        </PageHeader>

        <section aria-label="Steps" className="px-page mx-auto max-w-[1240px]">
          <ol className="border-t border-rule-strong">
            {steps.map(([title, copy], i) => (
              <li key={title} className="grid gap-x-10 gap-y-2 border-b border-rule py-6 md:grid-cols-[48px_minmax(0,1fr)_minmax(0,1.5fr)]">
                <span className="text-sm text-rust tabular-nums">{i + 1}</span>
                <h2 className="text-[clamp(22px,2.4vw,28px)] leading-snug">{title}</h2>
                <p className="text-ink-2">{copy}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={site.smsHref}>Text Papa</Button>
            <Button href="/contact" variant="secondary">Send an inquiry</Button>
          </div>
          <dl className="mt-16 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {notes.map(([title, copy]) => (
              <div key={title} className="rounded-xl border border-rule-strong bg-card p-6">
                <dt className="font-medium">{title}</dt>
                <dd className="mt-2 text-ink-2">{copy}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="px-page py-section mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="mt-3 text-[clamp(32px,4vw,48px)] leading-[1.08] tracking-[-0.02em]">Delivery, lead time, care</h2>
            <p className="mt-4 text-ink-2">
              Anything not answered here, <a href={site.phoneHref} className="text-ink underline decoration-rule-strong underline-offset-4 hover:decoration-rust">call or text Papa</a>.
              He&apos;d rather talk than type.
            </p>
          </div>
          <div className="border-t border-rule-strong">
            {faq.map(([q, a]) => (
              <details key={q} className="group border-b border-rule">
                <summary className="flex items-center justify-between gap-6 rounded-lg py-5 text-[19px] transition-colors duration-150 hover:text-rust">
                  <span>{q}</span>
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="flex-none text-ink-2 transition-transform duration-200 ease-out group-open:rotate-45">
                    <path d="M8 2v12M2 8h12" />
                  </svg>
                </summary>
                <p className="max-w-[60ch] pb-6 text-ink-2">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
