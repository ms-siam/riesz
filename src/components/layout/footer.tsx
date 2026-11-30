// src/components/layout/footer.tsx
// ---------------------------------------------------------------
// The bottom bar shown on EVERY page (placed in app/layout.tsx).
// ---------------------------------------------------------------

import Link from "next/link";

export function Footer() {
  return (
    // mt-auto pushes the footer to the bottom even on short pages
    <footer className="mt-auto border-t border-border">
      {/* Stacks vertically on small screens, side by side on 640px+ */}
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-2 py-6 text-sm text-muted xs:px-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Site name and purpose */}
        <p>
          <span className="font-serif font-semibold text-foreground">Riesz</span> · Mathematics,
          explained clearly.
        </p>
        {/* Footer links */}
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          <li>
            <Link href="/courses" className="hover:text-foreground">Courses</Link>
          </li>
          <li>
            <Link href="/problems" className="hover:text-foreground">Problems</Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-foreground">About</Link>
          </li>
        </ul>
      </div>
      {/* Small disclaimer line: a student-made site, not an official university page */}
      <p className="mx-auto max-w-6xl px-2 pb-6 text-xs text-muted xs:px-4">
        By a Student, For the Students...
      </p>
    </footer>
  );
}
