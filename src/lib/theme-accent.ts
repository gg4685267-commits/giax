/**
 * Manual accent-colour theming. The user picks one of the presets in Settings;
 * the choice overrides the app's `--primary` (and related) CSS variables on the
 * document root, which recolours buttons, active nav, the brand icon, links and
 * every other primary-accented element. Persisted to localStorage.
 */
export interface AccentPreset {
  id: string;
  name: string;
  hex: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { id: "indigo", name: "Indigo", hex: "#6366f1" },
  { id: "violet", name: "Violet", hex: "#8b5cf6" },
  { id: "blue", name: "Blue", hex: "#3b82f6" },
  { id: "sky", name: "Sky", hex: "#0ea5e9" },
  { id: "cyan", name: "Cyan", hex: "#06b6d4" },
  { id: "emerald", name: "Emerald", hex: "#10b981" },
  { id: "amber", name: "Amber", hex: "#f59e0b" },
  { id: "orange", name: "Orange", hex: "#f97316" },
  { id: "rose", name: "Rose", hex: "#f43f5e" },
  { id: "slate", name: "Graphite", hex: "#64748b" },
];

export const ACCENT_KEY = "giax-accent";
export const DEFAULT_ACCENT = "#f97316";

/** Pick a readable foreground (black/white) for a given accent background. */
function readableFg(hex: string): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
  return luminance > 165 ? "#0b0b12" : "#ffffff";
}

export function applyAccent(hex: string): void {
  if (typeof document === "undefined") return;
  const s = document.documentElement.style;
  s.setProperty("--primary", hex);
  s.setProperty("--sidebar-primary", hex);
  s.setProperty("--ring", hex);
  s.setProperty("--primary-foreground", readableFg(hex));
}

export function getSavedAccent(): string | null {
  if (typeof localStorage === "undefined") return null;
  try {
    return localStorage.getItem(ACCENT_KEY);
  } catch {
    return null;
  }
}

export function saveAccent(hex: string): void {
  try {
    localStorage.setItem(ACCENT_KEY, hex);
  } catch {
    /* ignore */
  }
}
