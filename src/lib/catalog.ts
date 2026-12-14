import { initialState, type BuilderState } from "./builder";

export const tableStyles: {
  id: string;
  title: string;
  copy: string;
  range: string;
  photo: string;
  position?: string;
  plan: BuilderState;
}[] = [
  {
    id: "trestle",
    title: "X-Trestle farm table",
    copy: "Rectangular top with breadboard ends on an X-braced trestle. The stretcher is held by an exposed, pegged through-tenon. Legs sit at the ends, so no one straddles a leg.",
    range: "Typically 6 to 8 ft · seats 6 to 10",
    photo: "xtrestle-windsor.jpg",
    plan: { ...initialState, style: "trestle", length: 7, width: 40 },
  },
  {
    id: "round",
    title: "Round pedestal",
    copy: "A round top on a four-arm scrolled pedestal. Good for square rooms and conversation, and there's no corner to walk into. The same base carries an oval top.",
    range: "48 to 66 in across · seats 4 to 8",
    photo: "round-angle.jpg",
    plan: { ...initialState, style: "round", diameter: 60 },
  },
  {
    id: "farmhouse",
    title: "Farmhouse, painted base",
    copy: "Tapered four-leg base painted black, or the color you choose, under a natural wood top. Reads a little more modern and pairs well with a bench.",
    range: "5 to 8 ft · seats 4 to 8 · matching bench available",
    photo: "black-leg-bench.jpg",
    plan: { ...initialState, style: "farmhouse", length: 6, width: 38, base: "black", bench: true },
  },
];

export const inStock = {
  title: '60" round trestle table',
  copy: "A thick round top on a heavy scrolled trestle base, all hand-picked wood with a natural hand-rubbed finish. Traditional joinery throughout. Seats four comfortably, six at a holiday.",
  specs: [
    ["Diameter", "60 in"],
    ["Height", "30 in"],
    ["Top", '2" solid hand-picked wood'],
    ["Finish", "Natural, hand-rubbed"],
  ],
};
