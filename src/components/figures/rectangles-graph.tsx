// src/components/figures/rectangles-graph.tsx
// ---------------------------------------------------------------
// Interactive graph: the area under a curve, filled with rectangles.
// The student chooses how many rectangles (any whole number from 1 to
// 100 000) with a slider or by typing. The sum of the rectangles gets
// closer and closer to the exact area, which the antiderivative gives.
//
// Use in a lesson:   <RectanglesGraph />
// Optional settings: <RectanglesGraph fn="x2" upTo={2} />
//   fn   = "2x" (default), "x2" (x²) or "sqrt" (√x)
//   upTo = where the area ends on the x-axis (0.5 to 3, default 2)
// ---------------------------------------------------------------

"use client"; // runs in the browser: it reacts to the slider and typing

import { useId, useState } from "react";

// ---------- The functions the student can choose ----------
// f = the curve, area = exact area from 0 to b (from the antiderivative),
// label = how it is written, anti = its antiderivative (for the text)
const FUNCTIONS = {
  "2x": { f: (x: number) => 2 * x, area: (b: number) => b * b, label: "f(x) = 2x", anti: "x²" },
  x2: { f: (x: number) => x * x, area: (b: number) => (b * b * b) / 3, label: "f(x) = x²", anti: "x³/3" },
  sqrt: {
    f: (x: number) => Math.sqrt(x),
    area: (b: number) => (2 / 3) * Math.pow(b, 1.5),
    label: "f(x) = √x",
    anti: "(2/3)x^(3/2)",
  },
} as const;
type FnKey = keyof typeof FUNCTIONS;

// ---------- Drawing area (SVG coordinates) ----------
const W = 680; // width of the drawing
const H = 300; // height of the drawing
const LEFT = 40; // where the y-axis is
const RIGHT = 660; // right end of the x-axis
const BOTTOM = 260; // where the x-axis is
const TOP = 20; // highest point the curve may reach
const X_MAX = 3; // the x-axis goes from 0 to 3

// The slider goes 0–100; it is spread on a log scale so that both
// small numbers (1, 2, 5) and huge ones (10 000) are easy to reach.
const MAX_N = 100000;
const sliderToN = (v: number) => Math.max(1, Math.round(Math.pow(10, (v / 100) * 5)));
const nToSlider = (n: number) => Math.round((Math.log10(n) / 5) * 100);

// Show numbers with 4 decimals (fewer for big numbers)
const show = (v: number) => (Math.abs(v) < 10 ? v.toFixed(4) : v.toFixed(3));

export function RectanglesGraph({ fn = "2x", upTo = 2 }: { fn?: FnKey; upTo?: number }) {
  const id = useId(); // unique ids for the labels (several graphs can be on one page)
  const [fnKey, setFnKey] = useState<FnKey>(fn); // chosen function
  const [b, setB] = useState(upTo); // where the area ends
  const [n, setN] = useState(4); // number of rectangles
  const [typed, setTyped] = useState("4"); // what is in the number box (may be invalid while typing)
  const [error, setError] = useState(""); // message shown when the typed number is invalid

  const { f, area, label, anti } = FUNCTIONS[fnKey];

  // ---------- Scale: from math coordinates to SVG coordinates ----------
  const yMax = Math.max(f(X_MAX), 1) * 1.05; // highest y shown
  const sx = (x: number) => LEFT + (x / X_MAX) * (RIGHT - LEFT);
  const sy = (y: number) => BOTTOM - (y / yMax) * (BOTTOM - TOP);

  // ---------- The curve: 120 short straight pieces ----------
  let curve = "";
  for (let i = 0; i <= 120; i++) {
    const x = (X_MAX * i) / 120;
    curve += `${i ? "L" : "M"}${sx(x).toFixed(1)} ${sy(f(x)).toFixed(1)}`;
  }

  // ---------- The rectangles and their total area ----------
  // Each rectangle uses the height at its RIGHT edge (as in class).
  const width = b / n; // width of one rectangle (dx)
  let sum = 0; // total area of all rectangles
  // Outline of all rectangles drawn as one shape (a "staircase")
  let stairs = `M${sx(0)} ${BOTTOM}`;
  for (let i = 1; i <= n; i++) {
    const xRight = i * width;
    const h = f(xRight);
    sum += h * width;
    // Drawing more than 2000 steps adds nothing visible, so stop drawing (but keep adding)
    if (n <= 2000) stairs += ` L${sx(xRight - width).toFixed(2)} ${sy(h).toFixed(2)} L${sx(xRight).toFixed(2)} ${sy(h).toFixed(2)}`;
  }
  if (n > 2000) {
    // So many rectangles they look exactly like the area: draw the area itself
    stairs = `M${sx(0)} ${BOTTOM}`;
    for (let i = 0; i <= 300; i++) {
      const x = (b * i) / 300;
      stairs += ` L${sx(x).toFixed(2)} ${sy(f(x)).toFixed(2)}`;
    }
  }
  stairs += ` L${sx(b)} ${BOTTOM} Z`;

  const exact = area(b); // exact area from the antiderivative
  const difference = Math.abs(sum - exact);

  // ---------- Reacting to the controls ----------
  // Slider moved → new number of rectangles
  function onSlider(v: number) {
    const next = sliderToN(v);
    setN(next);
    setTyped(String(next));
    setError("");
  }
  // Number typed → use it only if it is a whole number from 1 to 100 000
  function onTyped(text: string) {
    setTyped(text);
    const value = Number(text);
    if (!Number.isInteger(value) || value < 1 || value > MAX_N) {
      setError("Enter a whole number from 1 to 100 000");
      return;
    }
    setError("");
    setN(value);
  }

  return (
    <figure className="my-6 rounded-md border border-border bg-surface p-2 font-sans xs:p-4">
      {/* ---------- Controls (they wrap onto new lines on small screens) ---------- */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted xs:text-sm">
        {/* Which function */}
        <label htmlFor={`${id}-fn`}>Curve</label>
        <select
          id={`${id}-fn`}
          value={fnKey}
          onChange={(e) => setFnKey(e.target.value as FnKey)}
          className="rounded border border-border bg-background px-1 py-0.5 text-foreground"
        >
          {Object.entries(FUNCTIONS).map(([key, value]) => (
            <option key={key} value={key}>
              {value.label}
            </option>
          ))}
        </select>
        {/* Where the area ends */}
        <label htmlFor={`${id}-b`}>from 0 to x =</label>
        <input
          id={`${id}-b`}
          type="range"
          min={0.5}
          max={3}
          step={0.1}
          value={b}
          onChange={(e) => setB(Number(e.target.value))}
          className="w-24 min-w-0 accent-[var(--accent)]"
        />
        <span className="tabular-nums text-foreground">{b.toFixed(1)}</span>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted xs:text-sm">
        {/* How many rectangles: slider... */}
        <label htmlFor={`${id}-n`}>Rectangles</label>
        <input
          id={`${id}-n`}
          type="range"
          min={0}
          max={100}
          step={1}
          value={nToSlider(n)}
          onChange={(e) => onSlider(Number(e.target.value))}
          className="min-w-0 flex-1 accent-[var(--accent)]"
        />
        {/* ...or typed (any whole number up to 100 000) */}
        <input
          type="number"
          min={1}
          max={MAX_N}
          step={1}
          value={typed}
          onChange={(e) => onTyped(e.target.value)}
          aria-label="Number of rectangles"
          className="w-24 rounded border border-border bg-background px-2 py-0.5 text-foreground"
        />
      </div>
      {/* Error message for an invalid number */}
      {error && <p className="mt-1 text-xs text-[#b42318] dark:text-[#f19a8f]">{error}</p>}

      {/* ---------- The drawing ---------- */}
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`Area under ${label} filled with ${n} rectangles`}>
        {/* Rectangles (blue, see-through). Their outlines disappear when they get very thin. */}
        <path d={stairs} fill="var(--accent)" fillOpacity={0.22} stroke="var(--accent)" strokeWidth={n > 80 ? 0 : 1} />
        {/* The curve */}
        <path d={curve} fill="none" stroke="var(--highlight)" strokeWidth={2.5} />
        {/* Axes */}
        <line x1={LEFT} y1={BOTTOM} x2={RIGHT} y2={BOTTOM} stroke="var(--muted)" />
        <line x1={LEFT} y1={TOP} x2={LEFT} y2={BOTTOM} stroke="var(--muted)" />
        {/* Numbers 0, 1, 2, 3 under the x-axis */}
        {[0, 1, 2, 3].map((x) => (
          <text key={x} x={sx(x)} y={BOTTOM + 22} textAnchor="middle" fontSize={16} fill="var(--muted)">
            {x}
          </text>
        ))}
        {/* Dashed line where the area ends */}
        <line x1={sx(b)} y1={BOTTOM} x2={sx(b)} y2={sy(f(b))} stroke="var(--muted)" strokeDasharray="4 4" />
      </svg>

      {/* ---------- Results ---------- */}
      <div className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
        <div className="rounded bg-background p-2">
          <p className="text-xs text-muted">Sum of {n.toLocaleString()} rectangles</p>
          <p className="text-lg font-semibold tabular-nums">{show(sum)}</p>
        </div>
        <div className="rounded bg-background p-2">
          <p className="text-xs text-muted">Exact area, from {anti}</p>
          <p className="text-lg font-semibold tabular-nums">{show(exact)}</p>
        </div>
        <div className="rounded bg-background p-2">
          <p className="text-xs text-muted">Difference</p>
          <p className="text-lg font-semibold tabular-nums">{difference < 0.00005 ? "≈ 0" : show(difference)}</p>
        </div>
      </div>
      <figcaption className="mt-2 text-xs text-muted">
        More rectangles → thinner rectangles → the sum gets closer to the exact area.
      </figcaption>
    </figure>
  );
}
