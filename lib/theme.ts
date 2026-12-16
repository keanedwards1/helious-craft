export const THEME_PREFERENCES = ["light", "system", "dark"] as const;
export type ThemePreference = (typeof THEME_PREFERENCES)[number];

const STORAGE_KEY = "hc-theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/** Runs in <head> before first paint, so the saved theme never flashes. */
export const THEME_SCRIPT = `(function () {
  var root = document.documentElement;
  root.classList.remove('no-js'); root.classList.add('js');
  var pref = 'system';
  try { pref = localStorage.getItem('${STORAGE_KEY}') || 'system'; } catch (e) {}
  var dark = pref === 'dark' || (pref === 'system' && window.matchMedia('${DARK_QUERY}').matches);
  root.setAttribute('data-theme', dark ? 'dark' : 'light');
})();`;

let preference: ThemePreference | null = null;
const listeners = new Set<() => void>();

function readStored(): ThemePreference {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return THEME_PREFERENCES.find((option) => option === stored) ?? "system";
  } catch {
    return "system";
  }
}

export const getThemePreference = () => (preference ??= readStored());

function applyTheme() {
  const pref = getThemePreference();
  const dark = pref === "dark" || (pref === "system" && window.matchMedia(DARK_QUERY).matches);
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
}

export function setThemePreference(next: ThemePreference) {
  preference = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage can be blocked. The choice still holds for this visit.
  }
  applyTheme();
  listeners.forEach((notify) => notify());
}

export function subscribeToTheme(notify: () => void) {
  const query = window.matchMedia(DARK_QUERY);
  listeners.add(notify);
  query.addEventListener("change", applyTheme);
  return () => {
    listeners.delete(notify);
    query.removeEventListener("change", applyTheme);
  };
}
