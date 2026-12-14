import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Photo } from "@/components/Photo";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About Papa" };

const process = [
  {
    photo: "round-top.jpg",
    title: "Sourcing the wood",
    copy: "Papa picks every board himself, one at a time. He's looking for color, straight grain, and character: knots, figure, the way the grain moves.",
  },
  {
    photo: "tabletop-placemats.jpg",
    position: "center 40%",
    title: "Milling and matching",
    copy: "Boards dry to indoor humidity, then get planed flat and jointed. He lays out the top board by board so the grain and color flow across it.",
  },
  {
    photo: "peg-joint.jpg",
    title: "Joinery by hand",
    copy: "Trestles and pedestals are cut and fitted with mortise-and-tenon joints and locked with wooden pegs. Tops get breadboard ends so they stay flat through the seasons.",
  },
  {
    photo: "black-leg-garland.jpg",
    title: "A finish you can live with",
    copy: "Hand-rubbed oil, several coats. It brings up the grain without hiding the character, and it's easy to touch up at home if life leaves a mark.",
  },
];

export default function StoryPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="px-page mx-auto grid max-w-[1240px] items-center gap-10 pt-12 pb-section sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="eyebrow">About Papa</p>
            <h1 className="mt-4 text-[clamp(40px,5vw,64px)] leading-[1.05] tracking-[-0.02em]">
              He builds tables the way his grandfather&apos;s generation did, because it still works
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-2">
              Papa works a full week and spends his evenings and weekends in his shop in Poughquag, New York. He started building for
              his own family, then for friends, then for strangers on Facebook Marketplace who kept asking if he had another one.
              Every table is his work alone, from picking the boards to rubbing in the last coat of oil.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.smsHref}>Text Papa</Button>
              <Button href="/tables" variant="secondary">See his tables</Button>
            </div>
          </div>
          <Photo
            src="workshop-planks.jpg"
            alt="A hand-picked wood top on the bench in Papa's shop, just oiled"
            priority
            sizes="(max-width: 1024px) 100vw, 600px"
            className="aspect-[4/3] rounded-2xl"
          />
        </section>

        <section aria-labelledby="process" className="on-dark bg-night text-card">
          <div className="px-page py-section mx-auto max-w-[1240px]">
            <div className="max-w-[40rem]">
              <p className="text-sm font-medium text-rust-light">The process</p>
              <h2 id="process" className="mt-3 text-[clamp(32px,4vw,48px)] leading-[1.08] tracking-[-0.02em]">From a hand-picked board to your dining room</h2>
              <p className="mt-4 text-night-text">
                There&apos;s no shortcut in any of this. Each step takes the time it takes, and that&apos;s most of why the tables come out
                the way they do.
              </p>
            </div>
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {process.map((p, i) => (
                <li key={p.title}>
                  <Photo src={p.photo} alt="" position={p.position} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px" className="aspect-[4/3] rounded-xl" />
                  <p className="mt-5 text-sm text-rust-light tabular-nums">Step {i + 1}</p>
                  <h3 className="mt-1 text-[24px] leading-snug">{p.title}</h3>
                  <p className="mt-2 text-[15px] text-night-text">{p.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-page py-section mx-auto grid max-w-[1240px] items-center gap-12 md:grid-cols-2 lg:gap-16">
          <Photo src="xbase-detail.jpg" alt="X-trestle base with pegged stretcher" sizes="(max-width: 768px) 100vw, 600px" className="aspect-[4/3] rounded-2xl" />
          <div>
            <p className="eyebrow">Why hand-picked</p>
            <h2 className="mt-3 text-[clamp(30px,3.6vw,44px)] leading-[1.1] tracking-[-0.02em]">Every board chosen, not just ordered</h2>
            <p className="mt-5 text-ink-2">
              Papa doesn&apos;t order wood by the truckload. He looks at each board before it comes into the shop, and he passes on
              anything with twisted grain, hidden checks, or color that won&apos;t sit right next to its neighbors. What makes it to the
              bench is wood he&apos;d want at his own table.
            </p>
            <p className="mt-4 text-ink-2">
              Papa leaves the character in. A knot is a knot, and figure in the grain stays where it grew. Two tables built side by side
              will still look different, and that&apos;s the point.
            </p>
          </div>
        </section>

        <section className="px-page pb-section mx-auto max-w-[1240px]">
          <div className="flex flex-col items-start gap-8 rounded-2xl border border-rule-strong bg-card p-8 sm:p-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[40rem]">
              <p className="eyebrow">Have a room in mind?</p>
              <h2 className="mt-3 text-[clamp(28px,3.5vw,40px)] leading-[1.1] tracking-[-0.02em]">Tell Papa how many you seat, and he&apos;ll take it from there</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href={site.smsHref}>Text Papa</Button>
              <Button href="/contact" variant="secondary">Start a commission</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
