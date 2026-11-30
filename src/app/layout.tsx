// src/app/layout.tsx
// ---------------------------------------------------------------
// The ROOT layout: wraps every page of the site.
// Anything here (navbar, footer, theme script) appears on all pages.
// ---------------------------------------------------------------

import type { Metadata, Viewport } from "next";
import "./globals.css"; // site-wide styles (colours, fonts, lesson text, math)
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ThemeScript } from "@/components/theme/theme-script";

// Default page title and description (shown in browser tabs and search results).
// "%s | Riesz" means each page's own title is followed by "| Riesz".
export const metadata: Metadata = {
  title: { default: "Riesz — Mathematics, explained clearly", template: "%s | Riesz" },
  description:
    "Written lessons for university mathematics: limits, derivatives and integrals explained from first principles.",
};

// Mobile settings: use the device width, and tint the browser bar to match the theme
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#141413" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-theme="light" is the server default; ThemeScript corrects it before the page is drawn.
    // suppressHydrationWarning: React shouldn't complain that the script changed this attribute.
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        {/* Must run first: picks light/dark before anything is painted */}
        <ThemeScript />
      </head>
      {/* Full-height column: navbar on top, page content in the middle, footer at the bottom */}
      <body className="flex min-h-dvh flex-col antialiased">
        {/* Keyboard users can jump straight past the navbar */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-surface focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <Navbar />
        {/* The current page is rendered here */}
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
