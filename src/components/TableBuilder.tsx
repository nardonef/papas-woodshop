"use client";

import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/Button";
import { Photo } from "@/components/Photo";
import { baseColorHex, derive, initialState, type BaseColor, type BuilderState, type Oil, type Style } from "@/lib/builder";

const ON = "border-green";
const OFF = "border-line hover:border-line-2";
const sel = (on: boolean) => `border-2 bg-paper text-left transition-colors duration-150 ease-out ${on ? ON : OFF}`;
// Widest plan-view content: 10 ft table plus end chairs.
const PLAN_W = 362;
const PLAN_H = 340;

const styles: { id: Style; title: string; meta: string; photo: string; position?: string }[] = [
  { id: "trestle", title: "X-Trestle", meta: "Rectangular · pegged stretcher", photo: "xbase-detail.jpg" },
  { id: "round", title: "Round Pedestal", meta: "Round · scrolled four-arm base", photo: "round-base.jpg" },
  { id: "farmhouse", title: "Farmhouse", meta: "Rectangular · tapered four legs", photo: "black-leg-portrait.jpg", position: "center 42%" },
];

const bases: { id: BaseColor; title: string; meta: string }[] = [
  { id: "natural", title: "Natural", meta: "Same wood as the top" },
  { id: "black", title: "Black", meta: "Painted, satin" },
  { id: "white", title: "White", meta: "Painted, satin" },
];

const oils: { id: Oil; title: string; meta: string; photo: string; position?: string }[] = [
  { id: "natural", title: "Natural oil", meta: "Pale, shows the grey weathering", photo: "round-top.jpg" },
  { id: "warm", title: "Warm oil", meta: "Deeper amber, more contrast", photo: "black-leg-garland.jpg", position: "center 45%" },
];

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-4 flex items-baseline gap-3">
        <span className="font-serif text-[26px] text-gold-ink tabular-nums">{n}</span>
        <h2 className="font-serif text-2xl font-medium">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Slider({
  label, value, display, min, max, step, lo, hi, onChange,
}: { label: string; value: number; display: string; min: number; max: number; step: number; lo: string; hi: string; onChange: (n: number) => void }) {
  return (
    <label className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium text-muted">{label}</span>
        <span className="font-script text-[26px] leading-none text-gold-ink">{display}</span>
      </div>
      <input type="range" aria-label={label} aria-valuetext={display} min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} />
      <div className="flex justify-between text-xs text-muted"><span>{lo}</span><span>{hi}</span></div>
    </label>
  );
}

function Extra({ title, meta, on, onClick }: { title: string; meta: string; on: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className="flex items-center justify-between gap-4 bg-paper px-5 py-4 text-left transition-colors duration-150 ease-out hover:bg-cream">
      <span>
        <span className="block text-[15px] font-medium">{title}</span>
        <span className="mt-0.5 block text-[13px] text-muted">{meta}</span>
      </span>
      <span className={`text-sm font-medium ${on ? "text-green" : "text-gold-ink"}`}>{on ? "Added" : "Add"}</span>
    </button>
  );
}

export function TableBuilder() {
  const [s, setS] = useState<BuilderState>(initialState);
  const set = (patch: Partial<BuilderState>) => setS((prev) => ({ ...prev, ...patch }));
  const d = derive(s);
  const label = "text-[13px] text-muted";
  const planRef = useRef<HTMLDivElement>(null);
  const [planScale, setPlanScale] = useState(1);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setPlanScale(Math.min(1, e.contentRect.width / PLAN_W)));
    ro.observe(planRef.current!);
    return () => ro.disconnect();
  }, []);
  const resultRef = useRef<HTMLDivElement>(null);
  const [resultVisible, setResultVisible] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setResultVisible(e.isIntersecting));
    io.observe(resultRef.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div className="px-page mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-start gap-[clamp(28px,4vw,56px)] pb-[clamp(56px,7vw,96px)]">
      <div className="flex flex-col gap-10">
        <Step n="1" title="Base style">
          <div className="grid gap-3 sm:grid-cols-3">
            {styles.map((o) => (
              <button key={o.id} type="button" aria-pressed={s.style === o.id} onClick={() => set({ style: o.id, ...(o.id === "round" ? { bench: false } : {}) })} className={`flex p-0 sm:flex-col ${sel(s.style === o.id)}`}>
                <Photo src={o.photo} alt={o.title} position={o.position} sizes="(max-width: 640px) 120px, (max-width: 900px) 33vw, 200px" className="w-28 flex-none sm:aspect-[4/3] sm:w-full" />
                <div className="px-4 py-3">
                  <div className="font-serif text-[17px]">{o.title}</div>
                  <div className="mt-0.5 text-xs text-muted">{o.meta}</div>
                </div>
              </button>
            ))}
          </div>
        </Step>

        <Step n="2" title="Size">
          <div className="flex flex-col gap-6 border border-line bg-paper p-6">
            {d.isRound ? (
              <Slider label="Diameter" value={s.diameter} display={`${s.diameter} in`} min={42} max={72} step={6} lo="42 in" hi="72 in" onChange={(n) => set({ diameter: n })} />
            ) : (
              <>
                <Slider label="Length" value={s.length} display={d.lengthLabel} min={5} max={10} step={0.5} lo="5 ft" hi="10 ft" onChange={(n) => set({ length: n })} />
                <Slider label="Width" value={s.width} display={`${s.width} in`} min={34} max={46} step={2} lo="34 in · narrow" hi="46 in · wide" onChange={(n) => set({ width: n })} />
              </>
            )}
          </div>
          <div className="mt-3 text-[13px] leading-normal text-muted">
            Allow about 36 in between the table edge and a wall so chairs can pull out. Papa will check your room dimensions before cutting.
          </div>
        </Step>

        <Step n="3" title="Base color">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
            {bases.map((o) => (
              <button key={o.id} type="button" aria-pressed={s.base === o.id} onClick={() => set({ base: o.id })} className={`flex items-center gap-3 p-4 ${sel(s.base === o.id)}`}>
                <span className="h-7 w-7 flex-none rounded-full border border-line" style={{ background: baseColorHex[o.id] }} />
                <span>
                  <span className="block text-sm font-medium">{o.title}</span>
                  <span className="block text-xs text-muted">{o.meta}</span>
                </span>
              </button>
            ))}
          </div>
        </Step>

        <Step n="4" title="Top finish">
          <div className="grid grid-cols-2 gap-3">
            {oils.map((o) => (
              <button key={o.id} type="button" aria-pressed={s.oil === o.id} onClick={() => set({ oil: o.id })} className={`flex flex-col p-0 ${sel(s.oil === o.id)}`}>
                <Photo src={o.photo} alt={o.title} position={o.position} sizes="(max-width: 900px) 50vw, 300px" className="h-16 w-full" />
                <div className="px-4 py-3">
                  <div className="text-sm font-medium">{o.title}</div>
                  <div className="mt-0.5 text-xs text-muted">{o.meta}</div>
                </div>
              </button>
            ))}
          </div>
        </Step>

        <Step n="5" title="Extras">
          <div className="flex flex-col gap-0.5 border border-line bg-line">
            {!d.isRound && (
              <Extra title="Matching bench" meta="Same wood and base color, one long side" on={s.bench} onClick={() => set({ bench: !s.bench })} />
            )}
            <Extra title="Delivery and setup" meta="Otherwise local pickup in Poughquag, included" on={s.delivery} onClick={() => set({ delivery: !s.delivery })} />
          </div>
        </Step>
      </div>

      <div ref={resultRef} id="plan" className="flex scroll-mt-4 flex-col gap-0.5 border border-line bg-line wide:sticky wide:top-6">
        <div className="bg-paper px-6 pt-6 pb-4">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm font-medium text-muted">Plan view</span>
            <span className="text-xs text-muted">Chairs shown 20 in wide</span>
          </div>
          <div
            ref={planRef}
            className="relative mt-2"
            style={{
              height: PLAN_H * planScale,
              background:
                "repeating-linear-gradient(0deg,transparent 0 29px,var(--color-cream-3) 29px 30px),repeating-linear-gradient(90deg,transparent 0 29px,var(--color-cream-3) 29px 30px)",
            }}
          >
            <div className="absolute inset-0" style={{ transform: `scale(${planScale})` }}>
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-[background-color] duration-150 ease-out"
                style={{
                  width: d.tableW,
                  height: d.tableH,
                  borderRadius: d.isRound ? "50%" : 4,
                  background: d.topColor,
                  boxShadow: "inset 0 0 0 3px rgba(0,0,0,.08)",
                }}
              />
              {d.chairs.map((c, i) => (
                <div
                  key={i}
                  className="absolute top-1/2 left-1/2 h-[22px] w-[22px] rounded-full bg-green"
                  style={{ transform: `translate(calc(-50% + ${c.x}px), calc(-50% + ${c.y}px))` }}
                />
              ))}
              {d.showBench && (
                <div
                  className="absolute top-1/2 left-1/2 h-4 rounded-[4px] border border-black/20"
                  style={{ width: d.benchW, background: d.baseColorHex, transform: `translate(-50%, calc(-50% + ${d.benchY}px))` }}
                />
              )}
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 font-script text-xl whitespace-nowrap text-gold-ink">{d.dims}</div>
            </div>
          </div>
        </div>

        <div aria-live="polite" className="grid grid-cols-2 gap-4 bg-paper px-6 py-5">
          <div><div className={label}>Seats everyday</div><div className="font-serif text-[34px] leading-[1.1] tabular-nums">{d.seatsEveryday}</div></div>
          <div><div className={label}>Seats at a holiday</div><div className="font-serif text-[34px] leading-[1.1] tabular-nums">{d.seatsHoliday}</div></div>
        </div>

        <div className="flex flex-col gap-2 bg-paper px-6 py-5">
          <div className={label}>Your table</div>
          <div className="font-serif text-[22px] leading-[1.3]">{d.summaryTitle}</div>
          <div className="text-sm leading-[1.6] text-muted">{d.summaryDetail}</div>
        </div>


        <div className="flex flex-wrap gap-3 bg-paper px-6 py-5">
          <a href={d.smsHref} className={buttonClass("gold", "min-w-[160px] flex-1 text-center")}>
            Text this plan to Papa
          </a>
          <a href={d.mailHref} className={buttonClass("outline", "min-w-[160px] flex-1 text-center")}>
            Email it
          </a>
        </div>
      </div>

      <div
        inert={resultVisible}
        className={`on-dark fixed inset-x-0 bottom-0 z-10 flex items-center justify-between gap-4 bg-green px-page pt-3 pb-[max(12px,env(safe-area-inset-bottom))] text-cream shadow-[0_-4px_16px_rgba(0,0,0,.15)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out wide:hidden ${
          resultVisible ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="min-w-0">
          <div className="font-serif text-xl leading-tight">
            Seats {d.seatsEveryday} <span className="text-base text-line">· {d.seatsHoliday} at a holiday</span>
          </div>
          <div className="mt-1 truncate font-script text-lg leading-tight text-gold">{d.dims}</div>
        </div>
        <a href="#plan" className={buttonClass("outlineGold", "flex-none whitespace-nowrap")}>
          See plan
        </a>
      </div>
    </div>
  );
}
