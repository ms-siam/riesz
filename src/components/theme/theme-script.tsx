// src/components/theme/theme-script.tsx
// ---------------------------------------------------------------
// A tiny script that runs in the <head> BEFORE the page is drawn.
// It picks the right theme (light/dark) so the page never "flashes"
// white before turning dark.
//
// How the theme is chosen:
//   - If the visitor picked "light" or "dark" with the navbar button,
//     that choice is saved in localStorage under the key "theme".
//   - Otherwise ("system", the default) we follow the device setting.
// ---------------------------------------------------------------

// The script as a plain string (it must be plain JavaScript, not React)
const script = `
(function () {
  try {
    // Read the saved choice: "light", "dark", "system" or nothing
    var saved = localStorage.getItem("theme");
    // Does the device currently prefer dark mode?
    var systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    // Decide the final theme
    var theme = saved === "light" || saved === "dark" ? saved : (systemDark ? "dark" : "light");
    // Apply it to <html data-theme="...">, which our CSS reads
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    // localStorage can be blocked (private mode etc.) — then just keep the default
  }
})();
`;

// React component that places the script into the page
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
