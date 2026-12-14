import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { PlanDrawing } from "@/components/PlanDrawing";
import { derive } from "@/lib/builder";
import { inStock, tableStyles } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Tables" };

const gallery: { photo: string; alt: string; span?: string; position?: string }[] = [
  { photo: "xtrestle-chandelier.jpg", alt: "X-trestle table under a chandelier", span: "row-span-2" },
  { photo: "black-leg-garland.jpg", alt: "Farmhouse table set for the holidays", span: "sm:col-span-2" },
  { photo: "round-ovalrug.jpg", alt: "Round pedestal table on an oval rug" },
  { photo: "xbase-detail.jpg", alt: "X-trestle base with pegged stretcher" },
  { photo: "tabletop-placemats.jpg", alt: "Tabletop with placemats", position: "center 40%", span: "row-span-2" },
  { photo: "black-leg-bench-night.jpg", alt: "Farmhouse table and bench in the evening", span: "sm:col-span-2" },
  { photo: "xtrestle-rug.jpg", alt: "X-trestle table on a rug", span: "row-span-2" },
  { photo: "round-windsor.jpg", alt: "Round table with Windsor chairs" },
  { photo: "black-leg-night.jpg", alt: "Farmhouse table with a black base" },
];

export default function TablesPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PageHeader eyebrow="Tables" title="Ready now, or built for your room">
          A finished table is occasionally available for pickup. Everything else is built to order in one of three styles, sized to
          your space.
        </PageHeader>

        <section aria-labelledby="available" className="px-page mx-auto max-w-[1240px]">
          <div className="grid overflow-hidden rounded-2xl border border-rule-strong bg-card lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="grid grid-cols-2 gap-1 bg-rule">
              <Photo src="round-side.jpg" alt="60 inch round trestle table, side view" sizes="(max-width: 1024px) 100vw, 700px" className="col-span-2 aspect-[4/3]" />
              <Photo src="round-top.jpg" alt="The round tabletop from above" sizes="(max-width: 1024px) 50vw, 350px" className="aspect-[4/3]" />
              <Photo src="round-base.jpg" alt="The scrolled trestle base" sizes="(max-width: 1024px) 50vw, 350px" className="aspect-[4/3]" />
            </div>
            <div className="flex flex-col gap-5 p-6 sm:p-10">
              <p className="flex items-center gap-2 text-sm font-medium text-rust">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-rust" />
                Available now · local pickup
              </p>
              <h2 id="available" className="text-[clamp(30px,3.4vw,40px)] leading-[1.1] tracking-[-0.02em]">{inStock.title}</h2>
              <p className="text-ink-2">{inStock.copy}</p>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-rule pt-5">
                {inStock.specs.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[13px] text-muted">{k}</dt>
                    <dd className="mt-0.5 text-[15px] tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <Button href="/contact">Ask about this table</Button>
                <Button href={site.smsHref} variant="secondary">Text Papa</Button>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="built-to-order" className="px-page py-section mx-auto max-w-[1240px]">
          <div className="max-w-[40rem]">
            <p className="eyebrow">Built to order</p>
            <h2 id="built-to-order" className="mt-3 text-[clamp(32px,4vw,48px)] leading-[1.08] tracking-[-0.02em]">Three styles, any size</h2>
            <p className="mt-4 text-ink-2">
              Pick a base and tell Papa how many you seat and how much room you have. Lead time is usually 6 to 10 weeks, depending on
              the wood on hand.
            </p>
          </div>
          <div className="mt-12 flex flex-col gap-16">
            {tableStyles.map((t, i) => {
              const d = derive(t.plan);
              return (
                <article key={t.id} className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
                  <Photo
                    src={t.photo}
                    alt={t.title}
                    position={t.position}
                    sizes="(max-width: 768px) 100vw, 600px"
                    className={`aspect-[4/3] rounded-2xl ${i % 2 ? "md:order-2" : ""}`}
                  />
                  <div>
                    <h3 className="text-[clamp(28px,3vw,36px)] leading-tight tracking-[-0.01em]">{t.title}</h3>
                    <p className="mt-3 text-ink-2">{t.copy}</p>
                    <p className="mt-3 text-sm text-ink tabular-nums">{t.range}</p>
                    <figure className="grid-paper mt-6 rounded-xl border border-rule-strong px-4 pt-3 pb-3">
                      <PlanDrawing state={t.plan} labelSize={20} />
                      <figcaption className="mt-1 text-[13px] text-muted">
                        Shown at {d.dims}, seating {d.seatsEveryday} everyday and {d.seatsHoliday} at a holiday
                      </figcaption>
                    </figure>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-16 flex flex-wrap gap-3">
            <Button href="/build">Plan yours in the builder</Button>
            <Button href="/contact" variant="secondary">Start a commission</Button>
          </div>
        </section>

        <section id="past-builds" aria-labelledby="past-builds-title" className="scroll-mt-6 border-t border-rule">
          <div className="px-page py-section mx-auto max-w-[1240px]">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="past-builds-title" className="text-[clamp(32px,4vw,48px)] leading-[1.08] tracking-[-0.02em]">Past builds, at home</h2>
              <p className="text-sm text-ink-2">Photos from the families who own them</p>
            </div>
            <div className="mt-10 grid auto-rows-[200px] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[240px] lg:grid-cols-4">
              {gallery.map((g) => (
                <Photo key={g.photo} src={g.photo} alt={g.alt} position={g.position} sizes="(max-width: 1024px) 50vw, 300px" className={`rounded-xl ${g.span ?? ""}`} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
