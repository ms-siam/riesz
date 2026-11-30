// src/components/course/lesson-layout.tsx
// ---------------------------------------------------------------
// Page layout of a lesson, with a show/hide course outline.
// Big screens (1024px and up):
//   - Outline CLOSED (default): lesson centred, ☰ icon 16px to its left
//   - Outline OPEN: the original two-column layout — outline sidebar on
//     the left, lesson on the right; the icon becomes ✕ and sits 16px
//     left of the outline, level with its top
//   - Open/closed is remembered between lessons (localStorage)
// Small screens: no icon; the lesson page shows its "Contents" box.
// "On this page" (the list of sections):
//   - very wide screens: a list to the RIGHT of the lesson
//     (from 1280px when the outline is closed, from 1536px when open)
//   - otherwise: a small collapsible box above the lesson (placed by the
//     lesson page itself, see components/course/reading-page.tsx)
// ---------------------------------------------------------------

"use client"; // Runs in the browser because it remembers open/closed

import { useEffect, useState } from "react";
import { OnThisPage } from "./on-this-page";

// Name of the saved setting in the browser
const STORAGE_KEY = "riesz-outline-open";

type Props = {
  outline: React.ReactNode; // course title + outline list (the sidebar)
  children: React.ReactNode; // the lesson column
  onThisPage?: boolean; // true = show the "On this page" list of sections
};

export function LessonLayout({ outline, children, onThisPage = false }: Props) {
  // false = closed (also what the server renders)
  const [open, setOpen] = useState(false);

  // After the page loads: restore the student's last choice
  useEffect(() => {
    try {
      // Reading the browser's saved choice once after load (the server can't know it)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (localStorage.getItem(STORAGE_KEY) === "1") setOpen(true);
    } catch {
      // storage blocked (private mode etc.): just stay closed
    }
  }, []);

  // Open/close and remember the choice for the next lesson
  const toggle = () => {
    setOpen((was) => {
      const now = !was;
      try {
        localStorage.setItem(STORAGE_KEY, now ? "1" : "0");
      } catch {
        // storage blocked: still works, just not remembered
      }
      return now;
    });
  };

  return (
    // Whole page area. When open on big screens: the original two columns
    // (16rem outline + lesson). lg:pl-16 leaves room for the ✕ left of the
    // outline on 1024–1279px screens; from 1280px there is margin already.
    // group/layout + data-open let children react to open/closed with CSS
    // (used by the small "On this page" box in the lesson page)
    <div
      data-open={open}
      className={`group/layout mx-auto max-w-6xl px-2 py-6 xs:px-4 sm:py-10 ${
        open ? "lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10 lg:pl-16 xl:pl-4" : ""
      }`}
    >
      {/* ---------- Left sidebar (only when open, big screens only) ---------- */}
      {open && (
        <nav aria-label="Course contents" className="hidden lg:block">
          {/* Sticks while scrolling (same as the original sidebar) */}
          <div className="sticky top-20">
            {/* ✕ icon: 16px left of the outline, level with its top */}
            <div className="absolute right-full top-0 mr-4">
              <MenuButton open={open} onClick={toggle} />
            </div>
            {/* The outline; scrolls on its own if taller than the screen */}
            <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto pb-6 pr-2">{outline}</div>
          </div>
        </nav>
      )}

      {/* ---------- Lesson column ----------
          Closed: centred (mx-auto). Open: sits in the right-hand column. */}
      <div className={`relative mx-auto min-w-0 max-w-3xl ${open ? "lg:mx-0" : ""}`}>
        {/* ☰ icon (only when closed): 16px left of the lesson, sticks while scrolling */}
        {!open && (
          <div className="absolute inset-y-0 right-full mr-4 hidden lg:block">
            <div className="sticky top-20">
              <MenuButton open={open} onClick={toggle} />
            </div>
          </div>
        )}
        {/* "On this page" to the RIGHT of the lesson (very wide screens only).
            Needs more room when the outline is open, so it appears later. */}
        {onThisPage && (
          <div className={`absolute inset-y-0 left-full ml-10 hidden w-52 ${open ? "2xl:block" : "xl:block"}`}>
            <div className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto">
              <OnThisPage variant="aside" />
            </div>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------
// The ☰ / ✕ icon button. Three lines that smoothly turn into a cross:
// top line rotates down, bottom line rotates up, middle line fades out.
// ---------------------------------------------------------------
function MenuButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  // The button moves to a new place when the layout changes, so it appears
  // fresh. Start drawn in the OLD shape, then switch to the new shape one
  // frame later — that is what makes the change animate.
  const [cross, setCross] = useState(!open);
  useEffect(() => {
    // Two frames: makes sure the old shape is painted before switching
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => setCross(open));
    });
    return () => cancelAnimationFrame(id); // clean up if it changes again quickly
  }, [open]);

  // Shared look of each line: 20px wide, 2px thick, animates in 300ms
  const line = "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-in-out";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-label={open ? "Hide course contents" : "Show course contents"}
      // No border or background: just the icon. Turns accent colour on hover.
      className="flex h-10 w-10 items-center justify-center text-muted hover:text-accent"
    >
      {/* 20 × 16px box that holds the three lines */}
      <span className="relative block h-4 w-5" aria-hidden="true">
        {/* Top line: moves to the middle and tilts 45° */}
        <span className={`${line} ${cross ? "top-[7px] rotate-45" : "top-0"}`} />
        {/* Middle line: fades out */}
        <span className={`${line} top-[7px] ${cross ? "opacity-0" : "opacity-100"}`} />
        {/* Bottom line: moves to the middle and tilts −45° */}
        <span className={`${line} ${cross ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
      </span>
    </button>
  );
}
