import Link from "next/link";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Photo } from "@/components/Photo";
import { PlanDrawing } from "@/components/PlanDrawing";
import { derive } from "@/lib/builder";
import { tableStyles } from "@/lib/catalog";
import { site } from "@/lib/site";

const facts = [
  ["Hand-picked wood", "Every board is chosen by Papa himself for grain, color and character."],
  ["Traditional joinery", "Pegged trestles and through-tenons. No visible hardware, nothing that loosens over time."],
  ["Built to your room", "Round, rectangular or trestle, sized to your space and how many you seat."],
];

const steps = [
  ["Sourcing", "Papa hand-picks every board himself."],
  ["Milling", "Boards dried, planed flat, and matched for grain and color."],
  ["Joinery", "Trestles and bases cut and pegged by hand. Breadboard ends on every top."],
  ["Finish", "Hand-rubbed oil finish that brings up the grain and character."],
];

const quotes = [
  ["Heavier than anything we've owned. The kids do homework on it, we host on it, and it looks better every year.", "Round pedestal · Katonah"],
  ["He asked how many we seat at Thanksgiving before he asked anything else. That's who you want building your table.", "X-trestle commission · Yorktown"],
  ["Delivered it himself, set it in place, and showed us the grain he picked for the top. Our guests always ask about it.", "Farmhouse with bench · Croton"],
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="px-page mx-auto grid max-w-[1240px] items-center gap-10 pt-12 pb-section sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Dining tables · Poughquag, New York</p>
            <h1 className="mt-4 text-[clamp(44px,6.4vw,80px)] leading-[1.02] tracking-[-0.03em]">A table for everyone you feed on Sunday</h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-2">
              Papa builds solid wood dining tables one at a time, from boards he picks himself, joined the old way in his Poughquag
              shop. Round, rectangular or trestle, sized to your room.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.smsHref}>Text Papa</Button>
              <Button href="/build" variant="secondary">Plan a table</Button>
            </div>
            <p className="mt-5 text-sm text-ink-2">
              Or call <a href={site.phoneHref} className="text-ink tabular-nums">{site.phoneDisplay}</a>. Quotes are free and usually same-day.
            </p>
          </div>
          <figure>
            <Photo
              src="round-windsor.jpg"
              alt="Round wood table with black Windsor chairs in a dining room"
              position="center 60%"
              priority
              sizes="(max-width: 1024px) 100vw, 640px"
              className="aspect-[4/3] rounded-2xl"
            />
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm text-ink-2">
              <span>60&quot; round trestle, in stock for local pickup</span>
              <Link href="/tables" className="text-ink underline decoration-rule-strong underline-offset-4 hover:decoration-rust">See this table</Link>
            </figcaption>
          </figure>
        </section>

        <section aria-label="What goes into every table" className="border-y border-rule">
          <div className="px-page mx-auto grid max-w-[1240px] sm:grid-cols-3">
            {facts.map(([title, copy]) => (
              <div key={title} className="border-rule py-8 not-last:border-b sm:px-8 sm:not-last:border-r sm:not-last:border-b-0 sm:first:pl-0 sm:last:pr-0">
                <h2 className="text-[22px] leading-snug">{title}</h2>
                <p className="mt-2 text-[15px] text-ink-2">{copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-page py-section mx-auto max-w-[1240px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[36rem]">
              <p className="eyebrow">Three styles</p>
              <h2 className="mt-3 text-[clamp(32px,4vw,48px)] leading-[1.08] tracking-[-0.02em]">Drawn to scale, built to order</h2>
              <p className="mt-4 text-ink-2">
                Every table starts as a size that fits your room. Here are the three styles at a common size, with the chairs they hold.
              </p>
            </div>
            <Button href="/build" variant="secondary">Draw your own</Button>
          </div>
          <div className="grid-paper mt-10 overflow-hidden rounded-2xl border border-rule-strong">
            <div className="grid md:grid-cols-3">
              {tableStyles.map((t) => {
                const d = derive(t.plan);
                return (
                  <Link key={t.id} href="/tables" className="group border-rule p-5 not-last:border-b md:not-last:border-r md:not-last:border-b-0">
                    <PlanDrawing state={t.plan} labelSize={24} />
                    <h3 className="mt-3 text-[22px] leading-snug transition-colors duration-150 group-hover:text-rust">{t.title}</h3>
                    <p className="mt-1 text-sm text-ink-2 tabular-nums">
                      <span className="text-rust">{d.dims}</span> · seats {d.seatsEveryday}, {d.seatsHoliday} at a holiday
                    </p>
                  </Link>
                );
              })}
            </div>
            <div className="flex flex-wrap justify-between gap-2 border-t border-rule-strong bg-card px-5 py-3 text-[13px] text-muted">
              <span>Papa&apos;s Woodshop · Poughquag, NY</span>
              <span>Plan view · chairs 20 in wide</span>
            </div>
          </div>
        </section>

        <section className="on-dark bg-night text-card">
          <div className="px-page py-section mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Photo
              src="workshop-planks.jpg"
              alt="Planks being finished in the shop"
              sizes="(max-width: 1024px) 100vw, 600px"
              className="aspect-[4/3] rounded-2xl"
            />
            <div>
              <p className="text-sm font-medium text-rust-light">How it&apos;s made</p>
              <h2 className="mt-3 text-[clamp(32px,4vw,48px)] leading-[1.08] tracking-[-0.02em]">Good wood doesn&apos;t hurry, and neither does Papa</h2>
              <ol className="mt-8 border-t border-night-rule">
                {steps.map(([title, copy], i) => (
                  <li key={title} className="grid grid-cols-[32px_1fr] gap-x-4 border-b border-night-rule py-4">
                    <span className="text-sm text-rust-light tabular-nums">{i + 1}</span>
                    <span>
                      <span className="block font-medium">{title}</span>
                      <span className="block text-[15px] text-night-text">{copy}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <Button href="/story" variant="onDark" className="mt-8">Read Papa&apos;s story</Button>
            </div>
          </div>
        </section>

        <section className="px-page py-section mx-auto grid max-w-[1240px] items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <Photo
            src="peg-joint.jpg"
            alt="A pegged through-tenon joint on an X-trestle base"
            sizes="(max-width: 768px) 100vw, 480px"
            className="aspect-[3/4] max-h-[560px] rounded-2xl"
          />
          <div>
            <p className="eyebrow">About Papa</p>
            <h2 className="mt-3 text-[clamp(32px,4vw,48px)] leading-[1.08] tracking-[-0.02em]">A weekend shop, a grandfather&apos;s standards</h2>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-2">
              Papa builds tables in the hours after work and on weekends, and only the way he&apos;d want one in his own house: heavy
              tops, honest joints, and wood with a story. He sold the first few on Facebook Marketplace. The families who bought
              them keep sending photos.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              <Button href="/story" variant="link">Meet Papa</Button>
              <Button href="/tables#past-builds" variant="link">See their photos</Button>
            </div>
          </div>
        </section>

        {site.showTestimonials && (
          <section className="px-page pb-section mx-auto max-w-[1240px]">
            <h2 className="text-[clamp(28px,3.5vw,40px)] leading-tight">From the families</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {quotes.map(([quote, who]) => (
                <figure key={who} className="border-t border-rule-strong pt-6">
                  <blockquote className="font-serif text-[21px] leading-snug">{quote}</blockquote>
                  <figcaption className="mt-4 text-sm text-ink-2">{who}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="px-page pb-section mx-auto max-w-[1240px]">
          <div className="flex flex-col items-start gap-8 rounded-2xl border border-rule-strong bg-card p-8 sm:p-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[40rem]">
              <h2 className="text-[clamp(28px,3.5vw,40px)] leading-[1.1] tracking-[-0.02em]">Tell Papa how many you seat, and he&apos;ll take it from there</h2>
              <p className="mt-3 text-ink-2">Room size and how many you seat is enough to start. Photos of the room help.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href={site.smsHref}>Text Papa</Button>
              <Button href="/contact" variant="secondary">Send an inquiry</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
