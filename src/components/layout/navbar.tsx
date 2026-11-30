// src/components/layout/navbar.tsx
// ---------------------------------------------------------------
// The top bar shown on EVERY page (it is placed in app/layout.tsx).
// Wide screens: logo + links + theme button in one row.
// Narrow screens (phones, watches): logo + theme button + menu button;
// the links open in a dropdown.
// ---------------------------------------------------------------

"use client"; // Runs in the browser: the mobile menu needs open/close state

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme/theme-toggle";

// The links in the navbar. Add a new page here to show it in the menu.
const NAV_LINKS = [
  { href: "/courses", label: "Courses" },
  { href: "/problems", label: "Problems" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  // The current URL, used to highlight the active link
  const pathname = usePathname();
  // Whether the small-screen dropdown is open
  const [menuOpen, setMenuOpen] = useState(false);
  // Remember which page the menu was opened on, so it closes after navigating
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    // The page changed → close the menu (React-recommended pattern, no effect needed)
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  // True if a link points to the current section (e.g. /courses/... highlights "Courses")
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    // The bar itself. It sticks to the top only on screens taller than 400px,
    // so on a watch (very short screen) it doesn't eat the whole view.
    <header className="z-30 border-b border-border bg-background/90 backdrop-blur [@media(min-height:400px)]:sticky [@media(min-height:400px)]:top-0">
      {/* Inner row: limited width on big screens, small side padding on tiny ones */}
      <nav
        aria-label="Main"
        className="mx-auto flex h-12 max-w-6xl items-center gap-1 px-2 xs:h-14 xs:gap-2 xs:px-4"
      >
        {/* Logo / site name → home page */}
        <Link
          href="/"
          className="mr-auto flex min-w-0 items-center gap-2 font-serif text-lg font-semibold tracking-tight xs:text-xl"
        >
          {/* Square mark with an integral sign; hidden on the tiniest screens to save space */}
          <span
            aria-hidden="true"
            className="hidden size-7 shrink-0 items-center justify-center rounded-md bg-accent font-serif text-base text-background xs:inline-flex"
          >
            ∫
          </span>
          {/* The name itself; "truncate" adds … if there is really no space */}
          <span className="truncate">Riesz</span>
        </Link>

        {/* Links shown inline on screens 640px and wider */}
        <ul className="hidden items-center gap-1 sm:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                // aria-current tells screen readers which page is active
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`rounded-md px-3 py-2 text-sm transition-colors hover:bg-border/60 ${
                  isActive(link.href) ? "font-medium text-foreground" : "text-muted"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Theme button: always visible, on every screen size */}
        <ThemeToggle />

        {/* Menu button: only on screens narrower than 640px */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)} // open/close the dropdown
          aria-expanded={menuOpen} // tells screen readers if the menu is open
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted hover:bg-border/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent xs:size-9 sm:hidden"
        >
          {/* Hamburger icon when closed, X icon when open */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {/* The dropdown for small screens (only rendered while open) */}
      {menuOpen && (
        <ul id="mobile-menu" className="border-t border-border px-2 py-2 sm:hidden xs:px-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`block rounded-md px-3 py-2 text-sm hover:bg-border/60 ${
                  isActive(link.href) ? "font-medium text-foreground" : "text-muted"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
