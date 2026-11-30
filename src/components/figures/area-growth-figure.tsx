// src/components/figures/area-growth-figure.tsx
// ---------------------------------------------------------------
// A still figure for "the new area is A + f(x)·dx":
//   - blue: the old area A, from 0 up to x
//   - coral: the thin strip from x to x + dx, height f(x)
//   - brackets under the axis: A, dx, and the new area A + f(x)·dx
//
// Use in a lesson:  <AreaGrowthFigure />
// ---------------------------------------------------------------

export function AreaGrowthFigure() {
  return (
    <figure className="my-6 rounded-md border border-border bg-surface p-2 font-sans xs:p-4">
      <svg
        viewBox="0 0 680 345"
        className="w-full"
        role="img"
        aria-label="The area A from 0 to x, a thin strip of width dx and height f(x), and the new area A + f(x)·dx"
      >
        {/* Axes */}
        <line x1={130} y1={230} x2={600} y2={230} stroke="var(--muted)" />
        <line x1={150} y1={245} x2={150} y2={20} stroke="var(--muted)" />

        {/* Old area A (blue), from 0 to x */}
        <path d="M150 230 L360 116.5 L360 230 Z" fill="var(--accent)" fillOpacity={0.25} />
        <text x={300} y={205} textAnchor="middle" fontSize={22} fontWeight={600} fill="var(--accent)">
          A
        </text>

        {/* The thin strip (coral), from x to x + dx, height f(x) */}
        <rect x={360} y={116.5} width={40} height={113.5} fill="var(--highlight)" fillOpacity={0.65} />

        {/* The curve f(x) */}
        <line x1={150} y1={230} x2={500} y2={40.8} stroke="var(--foreground)" strokeWidth={2} />
        <text x={506} y={42} fontSize={16} fill="var(--foreground)">
          f(x)
        </text>

        {/* Height of the strip: a bracket on its right, labelled f(x) */}
        <path d="M414 120 L420 120 L420 230 L414 230 M420 175 L426 175" fill="none" stroke="var(--highlight)" strokeWidth={1.5} />
        <text x={430} y={180} fontSize={16} fill="var(--highlight)">
          f(x)
        </text>

        {/* Label for the strip's area, with a dashed pointer line */}
        <line x1={392} y1={118} x2={536} y2={92} stroke="var(--muted)" strokeDasharray="3 3" />
        <text x={542} y={88} fontSize={16} fill="var(--highlight)">
          strip area
        </text>
        <text x={542} y={108} fontSize={16} fill="var(--highlight)">
          f(x)·dx
        </text>

        {/* Labels on the x-axis */}
        <text x={146} y={250} textAnchor="end" fontSize={16} fill="var(--muted)">
          0
        </text>
        <text x={360} y={252} textAnchor="middle" fontSize={16} fill="var(--foreground)">
          x
        </text>
        <text x={412} y={252} fontSize={16} fill="var(--foreground)">
          x + dx
        </text>

        {/* Bracket under 0 → x: the old area A */}
        <path d="M150 264 L150 270 L356 270 L356 264 M253 270 L253 276" fill="none" stroke="var(--accent)" strokeWidth={1.5} />
        <text x={253} y={294} textAnchor="middle" fontSize={16} fill="var(--accent)">
          A: area up to x
        </text>

        {/* Bracket under x → x + dx: the tiny step dx */}
        <path d="M362 264 L362 270 L400 270 L400 264" fill="none" stroke="var(--highlight)" strokeWidth={1.5} />
        <text x={381} y={294} textAnchor="middle" fontSize={16} fill="var(--highlight)">
          dx
        </text>

        {/* Bracket under 0 → x + dx: the new area */}
        <path d="M150 304 L150 310 L400 310 L400 304 M275 310 L275 316" fill="none" stroke="var(--foreground)" strokeWidth={1.5} />
        <text x={275} y={336} textAnchor="middle" fontSize={16} fill="var(--foreground)">
          new area = A + f(x)·dx
        </text>
      </svg>
      <figcaption className="mt-1 text-xs text-muted">
        One tiny step dx to the right adds a thin strip of area f(x)·dx to the old area A.
      </figcaption>
    </figure>
  );
}