// src/components/course/on-this-page.tsx
// ---------------------------------------------------------------
// "On this page": a list of the ## headings of the lesson, so students
// can jump to a section.
//   variant="aside"  → narrow list next to the lesson (big screens),
//                      highlights the section being read
//   variant="inline" → a small "On this page" box above the lesson
//                      (phones, tablets, watches)
// The headings are read from the page itself after it loads, so any
// lesson gets this automatically. Headings get their ids from the
// rehype-slug plugin (see next.config.ts).
// ---------------------------------------------------------------

"use client"; // reads the page's headings and watches scrolling

import { useEffect, useState } from "react";

// One entry in the list
type Heading = { id: string; text: string };

// Read all ## headings of the lesson (empty list on the server)
function readHeadings(): Heading[] {
  return Array.from(document.querySelectorAll<HTMLHeadingElement>("article.lesson h2[id]")).map((h) => ({
    id: h.id,
    text: h.textContent ?? "",
  }));
}

export function OnThisPage({ variant }: { variant: "aside" | "inline" }) {
  // The headings found on the page
  const [headings, setHeadings] = useState<Heading[]>([]);
  // The id of the section currently on screen
  const [active, setActive] = useState<string>("");

  // After the page loads: collect the headings
  useEffect(() => {
    // Reading the page once after it appears; nothing to sync with React state
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHeadings(readHeadings());
  }, []);

  // Watch scrolling: the active section is the last heading that has
  // scrolled above the top area of the screen (below the navbar)
  useEffect(() => {
    if (variant !== "aside" || headings.length === 0) return;
    function update() {
      let current = headings[0].id; // before the first heading: the first one
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top < 140) current = h.id;
      }
      setActive(current);
    }
    update(); // once now
    window.addEventListener("scroll", update, { passive: true }); // and on every scroll
    return () => window.removeEventListener("scroll", update); // stop when leaving the page
  }, [headings, variant]);

  // Fewer than 2 headings → a list is not useful
  if (headings.length < 2) return null;

  // The list of links (shared by both variants)
  const list = (
    <ol className="space-y-1 text-sm">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            className={`block border-l-2 py-0.5 pl-3 transition-colors hover:text-accent ${
              active === h.id ? "border-accent text-accent" : "border-transparent text-muted"
            }`}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );

  // Small screens: a collapsible box
  if (variant === "inline") {
    return (
      <details className="mb-6 rounded-md border border-border bg-surface">
        <summary className="cursor-pointer px-3 py-2 text-sm font-medium">On this page</summary>
        <div className="border-t border-border px-3 py-3">{list}</div>
      </details>
    );
  }

  // Big screens: a plain list with a small heading
  return (
    <nav aria-label="On this page">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">On this page</p>
      {list}
    </nav>
  );
}
