"use client";

import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/Button";
import { Photo } from "@/components/Photo";
import { PlanDrawing } from "@/components/PlanDrawing";
import { baseColorHex, derive, initialState, type BaseColor, type BuilderState, type Oil, type Style } from "@/lib/builder";

const styles: { id: Style; title: string; meta: string; photo: string; position?: string }[] = [
  { id: "trestle", title: "X-Trestle", meta: "Rectangular, pegged stretcher", photo: "xbase-detail.jpg" },
  { id: "round", title: "Round pedestal", meta: "Round, four-arm base", photo: "round-base.jpg" },
  { id: "farmhouse", title: "Farmhouse", meta: "Rectangular, four legs", photo: "black-leg-portrait.jpg", position: "center 42%" },
];

const bases: { id: BaseColor; title: string; meta: string }[] = [
  { id: "natural", title: "Natural", meta: "Same wood as the top" },
  { id: "black", title: "Black", meta: "Painted, satin" },
  { id: "white", title: "White", meta: "Painted, satin" },
];

const oils: { id: Oil; title: string; meta: string; photo: string; position?: string }[] = [
  { id: "natural", title: "Natural oil", meta: "Pale, shows the natural grain", photo: "round-top.jpg" },
  { id: "warm", title: "Warm oil", meta: "Deeper amber, more contrast", photo: "black-leg-garland.jpg", position: "center 45%" },
];

const option = (on: boolean) =>
  `rounded-xl border bg-card text-left transition-[border-color,box-shadow] duration-150 ease-out ${
    on ? "border-ink shadow-[inset_0_0_0_1px_var(--color-ink)]" : "border-rule-strong hover:border-ink-2"
  }`;

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-rule pt-6">
      <h2 className="flex items-baseline gap-3 text-[24px] leading-tight">
        <span className="font-sans text-sm text-muted tabular-nums">{n}</span>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Slider({
  label, value, display, min, max, step, lo, hi, onChange,
}: { label: string; value: number; display: string; min: number; max: number; step: number; lo: string; hi: string; onChange: (n: number) => void }) {
  return (
    <label className="flex flex-col gap-3">
      <span className="flex items-baseline justify-between">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-[15px] text-rust tabular-nums">{display}</span>
      </span>
      <input type="range" aria-label={label} aria-valuetext={display} min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} />
      <span className="flex justify-between text-xs text-muted"><span>{lo}</span><span>{hi}</span></span>
    </label>
  );
}

function Toggle({ title, meta, on, onClick }: { title: string; meta: string; on: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`flex w-full items-center justify-between gap-4 px-4 py-3 ${option(on)}`}>
      <span>
        <span className="block text-[15px] font-medium">{title}</span>
        <span className="block text-sm text-ink-2">{meta}</span>
      </span>
      <span aria-hidden="true" className={`flex h-5 w-5 flex-none items-center justify-center rounded-[5px] border transition-colors duration-150 ${on ? "border-rust bg-rust text-card" : "border-rule-strong"}`}>
        {on && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M2.5 6.5l2.5 2.5 4.5-6" /></svg>
        )}
      </span>
    </button>
  );
}

export function TableBuilder() {
  const [s, setS] = useState<BuilderState>(initialState);
  const set = (patch: Partial<BuilderState>) => setS((prev) => ({ ...prev, ...patch }));
  const d = derive(s);

  const resultRef = useRef<HTMLDivElement>(null);
  const [resultVisible, setResultVisible] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setResultVisible(e.isIntersecting));
    io.observe(resultRef.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div className="px-page mx-auto grid max-w-[1240px] items-start gap-12 pb-section lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex flex-col gap-10">
        <Step n={1} title="Style">
          <div className="grid gap-3 sm:grid-cols-3">
            {styles.map((o) => (
              <button
                key={o.id}
                type="button"
                aria-pressed={s.style === o.id}
                onClick={() => set({ style: o.id, ...(o.id === "round" ? { bench: false } : {}) })}
                className={`flex overflow-hidden sm:flex-col ${option(s.style === o.id)}`}
              >
                <Photo src={o.photo} alt="" position={o.position} sizes="(max-width: 640px) 112px, 200px" className="w-28 flex-none sm:aspect-[4/3] sm:w-full" />
                <span className="px-3 py-3">
                  <span className="block font-serif text-[18px] leading-snug">{o.title}</span>
                  <span className="block text-[13px] text-ink-2">{o.meta}</span>
                </span>
              </button>
            ))}
          </div>
        </Step>

        <Step n={2} title="Size">
          <div className="flex flex-col gap-6 rounded-xl border border-rule-strong bg-card p-5">
            {d.isRound ? (
              <Slider label="Diameter" value={s.diameter} display={`${s.diameter} in`} min={42} max={72} step={6} lo="42 in" hi="72 in" onChange={(n) => set({ diameter: n })} />
            ) : (
              <>
                <Slider label="Length" value={s.length} display={d.lengthLabel} min={5} max={10} step={0.5} lo="5 ft" hi="10 ft" onChange={(n) => set({ length: n })} />
                <Slider label="Width" value={s.width} display={`${s.width} in`} min={34} max={46} step={2} lo="34 in, narrow" hi="46 in, wide" onChange={(n) => set({ width: n })} />
              </>
            )}
          </div>
          <p className="mt-3 text-sm text-ink-2">
            Allow about 36 in between the table edge and a wall so chairs can pull out. Papa checks your room dimensions before cutting.
          </p>
        </Step>

        <Step n={3} title="Base">
          <div className="grid gap-3 sm:grid-cols-3">
            {bases.map((o) => (
              <button key={o.id} type="button" aria-pressed={s.base === o.id} onClick={() => set({ base: o.id })} className={`flex items-center gap-3 p-3 ${option(s.base === o.id)}`}>
                <span className="h-7 w-7 flex-none rounded-full border border-rule-strong" style={{ background: baseColorHex[o.id] }} />
                <span>
                  <span className="block text-[15px] font-medium">{o.title}</span>
                  <span className="block text-[13px] text-ink-2">{o.meta}</span>
                </span>
              </button>
            ))}
          </div>
        </Step>

        <Step n={4} title="Top finish">
          <div className="grid grid-cols-2 gap-3">
            {oils.map((o) => (
              <button key={o.id} type="button" aria-pressed={s.oil === o.id} onClick={() => set({ oil: o.id })} className={`flex flex-col overflow-hidden ${option(s.oil === o.id)}`}>
                <Photo src={o.photo} alt="" position={o.position} sizes="(max-width: 1024px) 50vw, 280px" className="h-20 w-full" />
                <span className="px-3 py-3">
                  <span className="block text-[15px] font-medium">{o.title}</span>
                  <span className="block text-[13px] text-ink-2">{o.meta}</span>
                </span>
              </button>
            ))}
          </div>
        </Step>

        <Step n={5} title="Extras">
          <div className="flex flex-col gap-3">
            {!d.isRound && (
              <Toggle title="Matching bench" meta="Same wood and base, along one long side" on={s.bench} onClick={() => set({ bench: !s.bench })} />
            )}
            <Toggle title="Delivery and setup" meta="Otherwise local pickup in Poughquag, included" on={s.delivery} onClick={() => set({ delivery: !s.delivery })} />
          </div>
        </Step>
      </div>

      <div ref={resultRef} id="plan" className="scroll-mt-6 overflow-hidden rounded-2xl border border-rule-strong bg-card lg:sticky lg:top-6">
        <div className="grid-paper px-4 pt-4 pb-2">
          <PlanDrawing state={s} />
          <div className="flex justify-between gap-3 pt-2 text-[13px] text-muted">
            <span>Plan view, drawn to scale</span>
            <span>Chairs 20 in wide</span>
          </div>
        </div>
        <div aria-live="polite" className="grid grid-cols-2 border-t border-rule">
          <div className="px-5 py-4">
            <div className="text-sm text-ink-2">Seats everyday</div>
            <div className="font-serif text-[44px] leading-none tabular-nums">{d.seatsEveryday}</div>
          </div>
          <div className="border-l border-rule px-5 py-4">
            <div className="text-sm text-ink-2">At a holiday</div>
            <div className="font-serif text-[44px] leading-none tabular-nums">{d.seatsHoliday}</div>
          </div>
        </div>
        <div className="border-t border-rule px-5 py-4">
          <div className="font-serif text-[22px] leading-snug">{d.summaryTitle}</div>
          <p className="mt-1 text-sm text-ink-2">{d.summaryDetail}</p>
        </div>
        <div className="flex flex-wrap gap-3 border-t border-rule px-5 py-4">
          <a href={d.smsHref} className={buttonClass("primary", "md", "min-w-[180px] flex-1")}>Text this plan to Papa</a>
          <a href={d.mailHref} className={buttonClass("secondary", "md", "min-w-[120px] flex-1")}>Email it</a>
        </div>
      </div>

      <div
        inert={resultVisible}
        className={`on-dark fixed inset-x-0 bottom-0 z-10 flex items-center justify-between gap-4 bg-night px-page pt-3 pb-[max(12px,env(safe-area-inset-bottom))] text-card transition-transform duration-300 ease-out lg:hidden ${
          resultVisible ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="min-w-0">
          <div className="text-[15px] font-medium tabular-nums">
            Seats {d.seatsEveryday} <span className="font-normal text-night-text">· {d.seatsHoliday} at a holiday</span>
          </div>
          <div className="truncate text-[13px] text-rust-light tabular-nums">{d.dims}</div>
        </div>
        <a href="#plan" className={buttonClass("onDark", "sm", "flex-none")}>See plan</a>
      </div>
    </div>
  );
}
