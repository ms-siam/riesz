// src/components/figures/area-strip-figure.tsx
// ---------------------------------------------------------------
// A still figure (no buttons): the area A under f(x) from 0 up to x,
// plus one thin strip of width dx and height f(x) next to it.
// It sits next to the explanation "the area grows by f(x)·dx".
//
// Use in a lesson:  <AreaStripFigure />
// ---------------------------------------------------------------

export function AreaStripFigure() {
  return (
    <figure className="my-6 rounded-md border border-border bg-surface p-2 font-sans xs:p-4">
      <svg
        viewBox="0 0 680 300"
        className="w-full"
        role="img"
        aria-label="The area A under the line f(x) from 0 to x, and a thin strip of width dx and height f(x) next to it"
      >
        {/* Axes */}
        <line x1={160} y1={250} x2={560} y2={250} stroke="var(--muted)" />
        <line x1={180} y1={270} x2={180} y2={30} stroke="var(--muted)" />
        {/* The area A (blue) under the line, from 0 to x */}
        <path d="M180 250 L380 125 L380 250 Z" fill="var(--accent)" fillOpacity={0.25} />
        <text x={318} y={222} textAnchor="middle" fontSize={22} fontWeight={600} fill="var(--accent)">
          A
        </text>
        {/* The thin strip (coral): the extra area after a tiny step dx */}
        <rect x={380} y={125} width={22} height={125} fill="var(--highlight)" fillOpacity={0.65} />
        {/* The line f(x) */}
        <line x1={180} y1={250} x2={500} y2={50} stroke="var(--foreground)" strokeWidth={2.5} />
        <text x={508} y={54} fontSize={18} fill="var(--foreground)">
          f(x)
        </text>
        {/* Labels on the x-axis: 0 and x */}
        <text x={172} y={270} textAnchor="end" fontSize={16} fill="var(--muted)">
          0
        </text>
        <text x={380} y={272} textAnchor="middle" fontSize={18} fill="var(--foreground)">
          x
        </text>
        {/* Height of the strip = f(x) */}
        <line x1={420} y1={125} x2={420} y2={250} stroke="var(--highlight)" strokeDasharray="4 4" />
        <text x={430} y={194} fontSize={18} fill="var(--highlight)">
          height f(x)
        </text>
        {/* Width of the strip = dx */}
        <line x1={380} y1={284} x2={402} y2={284} stroke="var(--highlight)" strokeWidth={2} />
        <text x={410} y={290} fontSize={18} fill="var(--highlight)">
          width dx
        </text>
      </svg>
      <figcaption className="mt-1 text-xs text-muted">
        Blue: the area A up to x. Coral: the thin strip added by one tiny step dx.
      </figcaption>
    </figure>
  );
}
