// src/components/figures/curve-family.tsx
// ---------------------------------------------------------------
// Interactive graph for "+C": all the curves y = x³ + C.
// Every value of C gives the same shape, just moved up or down.
// The student drags C until the curve passes through the point
// (1, −1). That happens only for C = −2.
//
// Use in a lesson:  <CurveFamily />
// ---------------------------------------------------------------

"use client"; // runs in the browser: it reacts to the slider

import { useId, useState } from "react";

// ---------- Drawing area (SVG coordinates) ----------
const W = 680;
const H = 320;
const X_MIN = -2; // x-axis from −2…
const X_MAX = 2; // …to 2
const Y_MIN = -6; // y-axis from −6…
const Y_MAX = 6; // …to 6

// From math coordinates to SVG coordinates
const sx = (x: number) => 20 + ((x - X_MIN) / (X_MAX - X_MIN)) * (W - 40);
const sy = (y: number) => 10 + ((Y_MAX - y) / (Y_MAX - Y_MIN)) * (H - 20);

// The point the curve has to pass through
const POINT = { x: 1, y: -1 };

// Path of y = x³ + c, drawn as 100 short straight pieces.
// Points far outside the picture are clipped by the SVG (see clipPath).
function cubic(c: number) {
  let d = "";
  for (let i = 0; i <= 100; i++) {
    const x = X_MIN + ((X_MAX - X_MIN) * i) / 100;
    const y = Math.max(Math.min(x * x * x + c, Y_MAX + 4), Y_MIN - 4); // keep numbers small
    d += `${i ? "L" : "M"}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`;
  }
  return d;
}

export function CurveFamily() {
  // Unique id for the label and the clip area (only letters/digits, safe inside url(#…))
  const id = "cf" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const [c, setC] = useState(1); // the chosen C (starts at 1, not the answer)

  // Value of the curve at x = 1, and whether it hits the point
  const yAtPoint = POINT.x ** 3 + c;
  const hits = Math.abs(yAtPoint - POINT.y) < 1e-9;

  return (
    <figure className="my-6 rounded-md border border-border bg-surface p-2 font-sans xs:p-4">
      {/* ---------- Slider for C ---------- */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted xs:text-sm">
        <label htmlFor={`${id}-c`}>C =</label>
        <input
          id={`${id}-c`}
          type="range"
          min={-4}
          max={4}
          step={0.5}
          value={c}
          onChange={(e) => setC(Number(e.target.value))}
          className="min-w-0 flex-1 accent-[var(--accent)]"
        />
        <span className="w-10 tabular-nums text-foreground">{c}</span>
      </div>

      {/* ---------- The drawing ---------- */}
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`The curves y = x³ + C, with C = ${c} highlighted`}>
        <defs>
          {/* Nothing is drawn outside this rectangle */}
          <clipPath id={`${id}-clip`}>
            <rect x={20} y={10} width={W - 40} height={H - 20} />
          </clipPath>
        </defs>
        {/* Axes through 0 */}
        <line x1={sx(X_MIN)} y1={sy(0)} x2={sx(X_MAX)} y2={sy(0)} stroke="var(--muted)" />
        <line x1={sx(0)} y1={sy(Y_MIN)} x2={sx(0)} y2={sy(Y_MAX)} stroke="var(--muted)" />
        <g clipPath={`url(#${id}-clip)`}>
          {/* The whole family in light grey: C = −4, −3, …, 4 */}
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => (
            <path key={k} d={cubic(k)} fill="none" stroke="var(--border)" strokeWidth={1.5} />
          ))}
          {/* The chosen curve: green when it hits the point, blue otherwise */}
          <path d={cubic(c)} fill="none" stroke={hits ? "var(--summary-line)" : "var(--accent)"} strokeWidth={3} />
        </g>
        {/* The point (1, −1) */}
        <circle cx={sx(POINT.x)} cy={sy(POINT.y)} r={7} fill="var(--highlight)" />
        <text x={sx(POINT.x) + 12} y={sy(POINT.y) + 22} fontSize={18} fill="var(--foreground)">
          (1, −1)
        </text>
      </svg>

      {/* ---------- What is happening ---------- */}
      <p className={`mt-2 text-sm ${hits ? "font-semibold text-summary-line" : "text-muted"}`}>
        {hits
          ? "C = −2: the curve passes through (1, −1). This is the one: y = x³ − 2."
          : `At x = 1 this curve is at y = ${yAtPoint}. We need y = −1. Keep moving C.`}
      </p>
      <figcaption className="mt-1 text-xs text-muted">
        Every value of C gives the same shape, moved up or down. Only one passes through the point.
      </figcaption>
    </figure>
  );
}
