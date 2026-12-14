import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/Button";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Ordering & FAQ" };

const steps = [
  ["Tell Papa about your room", "Text, call, or send the inquiry form or a plan from the table builder. Room size and how many you seat is enough to start."],
  ["Get a quote", "Free, and usually the same day."],
  ["Reserve with half down", "The deposit holds the wood and your spot on the bench. Papa gives you a real finish date."],
  ["Papa builds it", "Usually 6 to 10 weeks, depending on the wood in the shop and the tables ahead of yours."],
  ["Pickup or delivery", "Pay the balance when the table is ready. Pickup in Poughquag is included; delivery is extra, based on distance."],
];

const notes = [
  ["What's included", "Design conversation, hand-picked reclaimed wood, traditional joinery, hand-rubbed finish, and local pickup in Poughquag."],
  ["What moves the price", "Overall size and top thickness, base style, a painted base, a matching bench, and delivery distance."],
];

const faq = [
  ["How long does a table take?", "Usually 6 to 10 weeks from deposit. It depends on the wood already in the shop and how many tables are ahead of yours. Papa will give you a real date when you order, not a guess."],
  ["Do you deliver?", "Local pickup in Poughquag is included. Delivery within the Hudson Valley, NYC, and nearby Connecticut is available for an additional fee based on distance. Papa brings the table in and sets it where you want it."],
  ["What wood is it, exactly?", "Reclaimed barn wood. Species varies by barn; Papa can tell you what a specific table is made from. All of it is old-growth, dense, and long since done moving."],
  ["How do I care for it?", "Wipe with a damp cloth, dry it, and skip harsh cleaners. Use trivets under hot pans. Once a year or so, a light coat of the same oil finish brings it back. Papa will send you home with instructions and can supply the oil."],
  ["Can you match a size or a chair I already have?", "Yes. Send room measurements, how many you seat day-to-day and at a holiday, and photos of your chairs. Height, overhang and leg placement are worked out to fit them."],
  ["Do you make benches or other pieces?", "Matching benches, yes. Other pieces from the same wood are occasionally possible; ask."],
];

const quotes = [
  ["Heavier than anything we've owned. The kids do homework on it, we host on it, and it looks better every year.", "Round pedestal · Katonah"],
  ["He asked how many we seat at Thanksgiving before he asked anything else. That's who you want building your table.", "X-trestle commission · Yorktown"],
  ["Delivered it himself, set it in place, and showed us the nail holes from the barn. Our guests always ask about it.", "Farmhouse with bench · Croton"],
];

export default function PricingPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader kicker="Ordering" title="How a commission works">
          Every table is quoted individually because the size, base, and the boards on hand all move the number. Here&apos;s how it
          goes from first message to your dining room.
        </PageHeader>

        <section className="px-page mx-auto max-w-[1200px] pt-2 pb-section">
          <ol className="border-t border-ink">
            {steps.map(([title, copy]) => (
              <li key={title} className="grid gap-x-10 gap-y-1.5 border-b border-line-2 py-6 wide:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
                <h2 className="font-serif text-[clamp(22px,2.4vw,28px)] leading-tight font-medium">{title}</h2>
                <p className="text-base leading-[1.6] text-muted">{copy}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={site.smsHref}>Text Papa</Button>
            <Button href="/contact" variant="outline">Send an inquiry</Button>
          </div>
          <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-10 gap-y-6 text-[15px] leading-[1.55] text-muted">
            {notes.map(([title, copy]) => (
              <div key={title}>
                <div className="mb-1 font-semibold text-ink">{title}</div>
                {copy}
              </div>
            ))}
          </div>
        </section>

        <section className="px-page py-section bg-cream-2">
          <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[clamp(32px,5vw,72px)]">
            <div>
              <div className="eyebrow mb-3">Questions</div>
              <h2 className="h2 mb-4">Delivery, lead time, care</h2>
              <p className="text-base leading-[1.6] text-muted">
                Anything not answered here,{" "}
                <a href={site.phoneHref} className="border-b border-ink text-ink">call or text Papa</a>. He&apos;d rather talk than type.
              </p>
            </div>
            <div className="flex flex-col border-t border-ink">
              {faq.map(([q, a]) => (
                <details key={q} className="group border-b border-line-2">
                  <summary className="flex justify-between gap-5 py-5 font-serif text-xl">
                    <span>{q}</span>
                    <span aria-hidden="true" className="text-2xl leading-none text-gold-muted transition-transform duration-150 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mb-5 text-[15px] leading-[1.6] text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {site.showTestimonials && (
          <section className="px-page py-section mx-auto max-w-[1200px]">
            <div className="mb-10 text-center">
              <div className="font-script text-[30px] text-gold-muted">From the families</div>
              <h2 className="h2-sm mt-1">What owners say</h2>
              <div className="mt-2.5 font-mono text-xs text-faint">sample quotes, replace with real Marketplace reviews</div>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
              {quotes.map(([quote, who]) => (
                <div key={who} className="border-t-[3px] border-gold pt-7">
                  <p className="mb-4 font-serif text-[21px] leading-[1.45] italic">{quote}</p>
                  <div className="text-xs tracking-[.14em] uppercase text-muted">{who}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
