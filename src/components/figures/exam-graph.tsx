// src/components/figures/exam-graph.tsx
// ---------------------------------------------------------------
// A static graph for exam questions: curves, a shaded region and
// labelled points. The graph itself is stored in exam-graph-presets.ts
// and picked by its id, so the .mdx stays short:
//
//   <ExamGraph id="s1-p4-q2" />
//
// No "use client": the SVG is built once at build time, so the page
// needs no JavaScript to show it (fast, and works everywhere).
// ---------------------------------------------------------------

import { EXAM_GRAPHS } from "./exam-graph-presets";

// ---------- The shape of one graph ----------
export type ExamGraphSpec = {
  xMin: number; // left edge of the picture (math units)
  xMax: number; // right edge
  yMin: number; // bottom edge
  yMax: number; // top edge
  curves: { fn: (x: number) => number; label: string; tone: "a" | "b" }[]; // curves to draw
  shades: { upper: (x: number) => number; lower: (x: number) => number; from: number; to: number }[]; // regions to fill
  points: { x: number; y: number; label: string }[]; // marked points
  caption: string; // sentence under the graph
};

// ---------- Drawing area (SVG units) ----------
const W = 680;
const H = 380;
const PAD = 24; // empty border inside the picture

// Colour of each curve tone (theme variables, so dark mode works)
const TONE = { a: "var(--accent)", b: "var(--highlight)" };

// Nice step between grid lines: 0.5, 1, 2 or 5 (×10ⁿ), about 6–12 lines
function gridStep(range: number) {
  const raw = range / 8;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const m = raw / p;
  return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
}

// Show a tick number without long decimals (and a real minus sign)
const tickText = (v: number) => String(Number(v.toFixed(2))).replace("-", "−");

export function ExamGraph({ id }: { id: string }) {
  const g = EXAM_GRAPHS[id];
  // A wrong id should be obvious while writing, not crash the page
  if (!g) return <p className="text-warn-line">Graph “{id}” not found.</p>;

  // From math coordinates to SVG coordinates
  const sx = (x: number) => PAD + ((x - g.xMin) / (g.xMax - g.xMin)) * (W - 2 * PAD);
  const sy = (y: number) => PAD + ((g.yMax - y) / (g.yMax - g.yMin)) * (H - 2 * PAD);

  // A curve as many short straight pieces; skips values that are not numbers
  // (e.g. √x for x < 0) and starts a new piece after a gap
  const curvePath = (fn: (x: number) => number) => {
    let d = "";
    let pen = false; // false = the next point starts a new piece
    for (let i = 0; i <= 400; i++) {
      const x = g.xMin + ((g.xMax - g.xMin) * i) / 400;
      const y = fn(x);
      if (!Number.isFinite(y)) {
        pen = false;
        continue;
      }
      const yc = Math.max(Math.min(y, g.yMax + 50), g.yMin - 50); // keep numbers small
      d += `${pen ? "L" : "M"}${sx(x).toFixed(1)} ${sy(yc).toFixed(1)}`;
      pen = true;
    }
    return d;
  };

  // A shaded region: along the top curve, then back along the bottom curve
  const shadePath = (s: ExamGraphSpec["shades"][number]) => {
    const n = 120;
    const top: string[] = [];
    const bottom: string[] = [];
    for (let i = 0; i <= n; i++) {
      const x = s.from + ((s.to - s.from) * i) / n;
      top.push(`${sx(x).toFixed(1)} ${sy(s.upper(x)).toFixed(1)}`);
      bottom.unshift(`${sx(x).toFixed(1)} ${sy(s.lower(x)).toFixed(1)}`);
    }
    return `M${top.join("L")}L${bottom.join("L")}Z`;
  };

  // Grid lines at "nice" values inside the picture
  const stepX = gridStep(g.xMax - g.xMin);
  const stepY = gridStep(g.yMax - g.yMin);
  const xs: number[] = [];
  for (let v = Math.ceil(g.xMin / stepX) * stepX; v <= g.xMax + 1e-9; v += stepX) xs.push(Number(v.toFixed(6)));
  const ys: number[] = [];
  for (let v = Math.ceil(g.yMin / stepY) * stepY; v <= g.yMax + 1e-9; v += stepY) ys.push(Number(v.toFixed(6)));

  // Where the axes sit (at 0, or at the edge if 0 is off the picture)
  const axisY = sy(Math.min(Math.max(0, g.yMin), g.yMax));
  const axisX = sx(Math.min(Math.max(0, g.xMin), g.xMax));
  const clipId = `eg-${id.replace(/[^a-zA-Z0-9]/g, "")}`; // unique and safe inside url(#…)

  return (
    <figure className="my-4 rounded-md border border-border bg-surface p-2 font-sans xs:p-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={g.caption}>
        <defs>
          {/* Nothing is drawn outside this rectangle */}
          <clipPath id={clipId}>
            <rect x={PAD} y={PAD} width={W - 2 * PAD} height={H - 2 * PAD} />
          </clipPath>
        </defs>

        {/* ---------- Grid ---------- */}
        {xs.map((v) => (
          <line key={`gx${v}`} x1={sx(v)} y1={PAD} x2={sx(v)} y2={H - PAD} stroke="var(--border)" strokeWidth={1} />
        ))}
        {ys.map((v) => (
          <line key={`gy${v}`} x1={PAD} y1={sy(v)} x2={W - PAD} y2={sy(v)} stroke="var(--border)" strokeWidth={1} />
        ))}

        {/* ---------- Axes ---------- */}
        <line x1={PAD} y1={axisY} x2={W - PAD} y2={axisY} stroke="var(--muted)" strokeWidth={1.5} />
        <line x1={axisX} y1={PAD} x2={axisX} y2={H - PAD} stroke="var(--muted)" strokeWidth={1.5} />

        {/* ---------- Tick numbers (0 is skipped: both axes meet there) ---------- */}
        {xs.filter((v) => Math.abs(v) > 1e-9).map((v) => (
          <text key={`tx${v}`} x={sx(v)} y={axisY + 16} fontSize={13} textAnchor="middle" fill="var(--muted)">
            {tickText(v)}
          </text>
        ))}
        {ys.filter((v) => Math.abs(v) > 1e-9).map((v) => (
          <text key={`ty${v}`} x={axisX - 6} y={sy(v) + 4} fontSize={13} textAnchor="end" fill="var(--muted)">
            {tickText(v)}
          </text>
        ))}

        <g clipPath={`url(#${clipId})`}>
          {/* ---------- Shaded regions (under the curves) ---------- */}
          {g.shades.map((s, i) => (
            <path key={`s${i}`} d={shadePath(s)} fill="var(--accent)" fillOpacity={0.18} stroke="none" />
          ))}
          {/* ---------- Curves ---------- */}
          {g.curves.map((c, i) => (
            <path key={`c${i}`} d={curvePath(c.fn)} fill="none" stroke={TONE[c.tone]} strokeWidth={2.5} />
          ))}
        </g>

        {/* ---------- Marked points with labels ---------- */}
        {g.points.map((p, i) => {
          // Put the label on the side with more room
          const right = sx(p.x) < W * 0.6;
          return (
            <g key={`p${i}`}>
              <circle cx={sx(p.x)} cy={sy(p.y)} r={5} fill="var(--summary-line)" />
              <text
                x={sx(p.x) + (right ? 9 : -9)}
                y={sy(p.y) - 9}
                fontSize={14}
                textAnchor={right ? "start" : "end"}
                fill="var(--foreground)"
                // A halo in the background colour keeps the label readable over grid lines and numbers
                stroke="var(--surface)"
                strokeWidth={5}
                strokeLinejoin="round"
                paintOrder="stroke"
              >
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* ---------- Legend: which colour is which curve ---------- */}
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs xs:text-sm">
        {g.curves.map((c, i) => (
          <span key={`l${i}`} className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-5" style={{ background: TONE[c.tone] }} aria-hidden="true" />
            {c.label}
          </span>
        ))}
      </div>
      <figcaption className="mt-1 text-xs text-muted">{g.caption}</figcaption>
    </figure>
  );
}
