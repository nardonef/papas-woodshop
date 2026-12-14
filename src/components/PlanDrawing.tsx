import { derive, PX_PER_IN, type BuilderState } from "@/lib/builder";

// One fixed viewBox for every drawing, so tables of different sizes stay to scale with each other.
const VIEWBOX = "-224 -160 448 300";
const CHAIR_W = 20 * PX_PER_IN;
const CHAIR_D = 40;
const BENCH_D = 32;
const DIM_GAP = 26 + CHAIR_D / 2 + 16;

const tick = (x: number, y: number) => `M${x - 4} ${y + 4}L${x + 4} ${y - 4}`;

function Dim({ x1, y1, x2, y2, label, size }: { x1: number; y1: number; x2: number; y2: number; label: string; size: number }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-rust" strokeWidth={1} />
      <path d={tick(x1, y1) + tick(x2, y2)} className="stroke-rust" strokeWidth={1.5} />
      <text
        x={mx}
        y={my}
        transform={x1 === x2 ? `rotate(-90 ${mx} ${my})` : undefined}
        textAnchor="middle"
        dominantBaseline="central"
        paintOrder="stroke"
        strokeWidth={size * 0.6}
        strokeLinejoin="round"
        fontSize={size}
        className="fill-rust stroke-card font-sans font-medium tabular-nums"
      >
        {label}
      </text>
    </g>
  );
}

// labelSize is in drawing units; small drawings need larger labels to stay legible once scaled down.
export function PlanDrawing({ state, labelSize = 15, className = "" }: { state: BuilderState; labelSize?: number; className?: string }) {
  const d = derive(state);
  const hw = d.tableW / 2;
  const hh = d.tableH / 2;
  const ext = "stroke-rust/40";
  // Round tables face chairs to the center; rectangular ones square them to the nearest edge.
  const facing = (x: number, y: number) =>
    d.isRound ? (Math.atan2(y, x) * 180) / Math.PI + 90 : Math.abs(x) > hw ? Math.sign(x) * 90 : y < 0 ? 0 : 180;

  return (
    <svg
      viewBox={VIEWBOX}
      role="img"
      aria-label={`Plan view of a ${d.summaryTitle}, seating ${d.seatsEveryday} everyday and ${d.seatsHoliday} at a holiday`}
      className={`block h-auto w-full ${className}`}
    >
      {d.chairs.map((c, i) => (
        <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${facing(c.x, c.y)})`}>
          <rect x={-CHAIR_W / 2} y={-CHAIR_D / 2} width={CHAIR_W} height={CHAIR_D} rx={6} className="fill-card stroke-ink" strokeWidth={1.25} />
          <rect x={-CHAIR_W / 2} y={-CHAIR_D / 2} width={CHAIR_W} height={7} rx={3} className="fill-ink" />
        </g>
      ))}
      {d.showBench && (
        <rect x={-d.benchW / 2} y={d.benchY - BENCH_D / 2} width={d.benchW} height={BENCH_D} rx={3} fill={d.baseColorHex} className="stroke-ink" strokeWidth={1.25} />
      )}

      {d.isRound ? (
        <>
          <circle r={hw} fill={d.topColor} className="stroke-ink" strokeWidth={1.25} />
          <Dim x1={-hw} y1={0} x2={hw} y2={0} label={`${state.diameter} in`} size={labelSize} />
        </>
      ) : (
        <>
          <rect x={-hw} y={-hh} width={d.tableW} height={d.tableH} rx={2} fill={d.topColor} className="stroke-ink" strokeWidth={1.25} />
          <path d={`M${-hw + 12} ${-hh}V${hh}M${hw - 12} ${-hh}V${hh}`} className="stroke-ink/40" strokeWidth={1} />
          <path d={`M${-hw} ${-hh - 4}V${-hh - DIM_GAP - 6}M${hw} ${-hh - 4}V${-hh - DIM_GAP - 6}`} className={ext} strokeWidth={1} />
          <path d={`M${hw + 4} ${-hh}H${hw + DIM_GAP + 6}M${hw + 4} ${hh}H${hw + DIM_GAP + 6}`} className={ext} strokeWidth={1} />
          <Dim x1={-hw} y1={-hh - DIM_GAP} x2={hw} y2={-hh - DIM_GAP} label={d.lengthLabel} size={labelSize} />
          <Dim x1={hw + DIM_GAP} y1={-hh} x2={hw + DIM_GAP} y2={hh} label={`${state.width} in`} size={labelSize} />
        </>
      )}
    </svg>
  );
}
