// src/components/course/outline-toggle.tsx
// ---------------------------------------------------------------
// Hamburger button + course outline for BIG screens (1024px and up).
// - Sits just to the LEFT of the centred lesson (16px gap) and
//   sticks there while scrolling.
// - Outline is hidden by default so students can focus on the lesson.
// - Click ☰ to show it; click ✕, press Escape, click outside, or
//   pick a lesson to hide it again.
// (Small screens keep the <details> "Contents" box in the lesson page.)
// ---------------------------------------------------------------

"use client"; // Runs in the browser because it remembers open/closed

import { useEffect, useRef, useState } from "react";

export function OutlineToggle({ children }: { children: React.ReactNode }) {
  // false = outline hidden when the page loads
  const [open, setOpen] = useState(false);
  // Points at the button + panel, so we can tell "click inside" from "click outside"
  const boxRef = useRef<HTMLDivElement>(null);

  // While open: Escape or a click outside hides the outline
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    // Remove the listeners when it closes (or the page changes)
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    // A thin "rail" glued to the left edge of the lesson column:
    //   right-full = starts where the lesson starts, mr-4 = 16px gap.
    // It is as tall as the lesson, so the button inside can stick while scrolling.
    // z-20 keeps the panel above the lesson's maths (KaTeX) and under the navbar (z-30).
    <div className="absolute inset-y-0 right-full z-20 mr-4 hidden lg:block">
      {/* Sticks just below the navbar (navbar is about 4rem tall) */}
      <div ref={boxRef} className="sticky top-20">
        {/* ☰ / ✕ button */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="lesson-outline"
          aria-label={open ? "Hide course contents" : "Show course contents"}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-muted hover:border-accent hover:text-accent"
        >
          {open ? (
            // ✕ icon (two crossed lines)
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            // ☰ icon (three lines)
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>

        {/* The outline panel, only rendered while open */}
        {open && (
          <div
            id="lesson-outline"
            // Close after a lesson link is clicked
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a")) setOpen(false);
            }}
            // Opens below the button.
            // Screens 1340px+ : opens to the LEFT, in the empty margin, so it never covers the lesson.
            // Narrower screens: no room on the left, so it opens to the right, over the lesson.
            className="absolute left-0 top-12 max-h-[calc(100dvh-8rem)] w-64 overflow-y-auto rounded-md border border-border bg-surface p-4 shadow-lg min-[1340px]:left-auto min-[1340px]:right-0"
          >
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
