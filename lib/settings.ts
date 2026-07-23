export type Theme = "dark" | "light";

const defaults = { theme: "dark" as Theme, motion: true };

export function loadSettings(): { theme: Theme; motion: boolean } {
  if (typeof window === "undefined") return defaults;
  let theme: Theme = defaults.theme;
  let motion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    const t = localStorage.getItem("theme");
    if (t === "dark" || t === "light") theme = t;
    const m = localStorage.getItem("motion");
    if (m === "on") motion = true;
    if (m === "off") motion = false;
  } catch {
    /* storage blocked — use defaults */
  }
  return { theme, motion };
}

export function saveTheme(t: Theme) {
  try { localStorage.setItem("theme", t); } catch { /* ignore */ }
}

export function saveMotion(m: boolean) {
  try { localStorage.setItem("motion", m ? "on" : "off"); } catch { /* ignore */ }
}
