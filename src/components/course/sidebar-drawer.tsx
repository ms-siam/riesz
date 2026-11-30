// src/components/course/sidebar-drawer.tsx
// ---------------------------------------------------------------
// Course contents for BIG screens (1024px and up).
// Closed by default; a "☰ Contents" button slides it in from the left.
// Closes with ✕, the Escape key, a click outside, or a lesson link click.
// (Small screens use the <details> box in the lesson page instead.)
// ---------------------------------------------------------------

"use client"; // Runs in the browser because it remembers open/closed

import { useEffect, useState } from "react";

export function SidebarDrawer({ children }: { children: React.ReactNode }) {
  // false = closed when the page loads
  const [open, setOpen] = useState(false);

  // Escape closes the drawer (listen only while it's open)
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey); // clean up
  }, [open]);

  return (
    // Whole thing hidden below 1024px
    <div className="hidden lg:block">
      {/* ☰ button that opens the drawer, sits above the breadcrumb */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-label="Open course contents"
        className="mb-6 flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-sm font-medium hover:border-accent"
      >
        <span aria-hidden="true">☰</span> Contents
      </button>

      {/* Dim background behind the open drawer; clicking it closes the drawer.
          z-40 = above the navbar (z-30) */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black/30" onClick={() => setOpen(false)} aria-hidden="true" />
      )}

      {/* The drawer: off-screen to the left when closed, slides in when open */}
      <div
        inert={!open} // when closed, its links can't be reached with Tab
        onClick={(e) => {
          // Close after a lesson link is clicked
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
        className={`fixed left-0 top-0 z-50 h-full w-80 overflow-y-auto border-r border-border bg-background p-6 shadow-xl transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* ✕ close button, top-right corner */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close course contents"
          className="absolute right-4 top-4 rounded px-2 py-1 text-muted hover:text-accent"
        >
          ✕
        </button>

        {/* The course title + outline passed in from the lesson page */}
        {children}
      </div>
    </div>
  );
}