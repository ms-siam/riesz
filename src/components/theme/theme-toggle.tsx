// src/components/theme/theme-toggle.tsx
// ---------------------------------------------------------------
// The theme button in the navbar.
// Each click cycles:  System → Light → Dark → System ...
// "System" (the default) follows the visitor's device setting.
// ---------------------------------------------------------------

"use client"; // This component runs in the browser (it needs clicks and localStorage)

import { useEffect, useSyncExternalStore } from "react";

// The three possible modes
type Mode = "system" | "light" | "dark";

// Order used when clicking the button
const NEXT_MODE: Record<Mode, Mode> = { system: "light", light: "dark", dark: "system" };

// Text for screen readers and the tooltip
const LABELS: Record<Mode, string> = {
  system: "Theme: system (click for light)",
  light: "Theme: light (click for dark)",
  dark: "Theme: dark (click for system)",
};

// ---------- A tiny "store" so React re-renders when the mode changes ----------

// Functions to call when the mode changes
const listeners = new Set<() => void>();

// Read the saved mode from localStorage (default: "system")
function readMode(): Mode {
  try {
    const saved = localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return "system"; // localStorage blocked → behave like system
  }
}

// Let React subscribe to mode changes
function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

// Apply a mode: save it, update <html data-theme>, and notify React
function setMode(mode: Mode) {
  try {
    // "system" means: forget the saved choice
    if (mode === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", mode);
  } catch {
    // ignore storage errors; the theme still changes for this visit
  }
  applyTheme(mode);
  listeners.forEach((callback) => callback());
}

// Turn a mode into the real theme and put it on <html>
function applyTheme(mode: Mode) {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = mode === "system" ? (systemDark ? "dark" : "light") : mode;
  document.documentElement.setAttribute("data-theme", theme);
}

// ---------- The button component ----------
export function ThemeToggle() {
  // Current mode. On the server we don't know it yet, so we assume "system".
  const mode = useSyncExternalStore(subscribe, readMode, () => "system" as Mode);

  // While in "system" mode, follow the device live (e.g. phone switches to dark at night)
  useEffect(() => {
    if (mode !== "system") return; // only needed in system mode
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system"); // re-apply when the device changes
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange); // clean up
  }, [mode]);

  return (
    <button
      type="button"
      onClick={() => setMode(NEXT_MODE[mode])} // go to the next mode
      aria-label={LABELS[mode]} // spoken by screen readers
      title={LABELS[mode]} // tooltip on hover
      // Square icon button; size shrinks a little on tiny screens
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted hover:bg-border/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent xs:size-9"
    >
      {/* Show a different icon for each mode */}
      {mode === "system" && <MonitorIcon />}
      {mode === "light" && <SunIcon />}
      {mode === "dark" && <MoonIcon />}
    </button>
  );
}

// ---------- Small inline SVG icons (no icon library needed) ----------

// Shared SVG settings for all icons
const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor", // icon uses the text colour
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true, // decorative: the button's label already describes it
};

// Monitor = "system"
function MonitorIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  );
}

// Sun = "light"
function SunIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

// Moon = "dark"
function MoonIcon() {
  return (
    <svg {...iconProps}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}
