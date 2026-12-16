/**
 * Browser side of the theme preference (see theme.ts): reading and saving
 * the choice, applying it to the document, and keeping it in step with other
 * tabs and, for "System", with the operating system. Client-only.
 */
import { media } from "@/lib/breakpoints";
import {
  DEFAULT_THEME_PREFERENCE,
  isThemePreference,
  THEME_ATTRIBUTE,
  THEME_STORAGE_KEY,
  type ResolvedTheme,
  type ThemePreference,
} from "@/lib/theme";
import { browserThemeColor } from "@/styles/browser-theme";

/** Fired on window when this tab changes the preference. */
const CHANGE_EVENT = "clarity-point:themechange";
/** Set on <html> for one frame so colours swap at once, not via transitions. */
const SWITCHING_ATTRIBUTE = "data-theme-switching";

export function readThemePreference(): ThemePreference {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return isThemePreference(saved) ? saved : DEFAULT_THEME_PREFERENCE;
  } catch {
    // Storage can be unavailable (privacy modes); fall back to the default
    return DEFAULT_THEME_PREFERENCE;
  }
}

function resolveTheme(preference: ThemePreference): ResolvedTheme {
  if (preference !== "system") return preference;
  return window.matchMedia(media.prefersDark).matches ? "dark" : "light";
}

function applyTheme(preference: ThemePreference) {
  const root = document.documentElement;
  const theme = resolveTheme(preference);
  if (root.getAttribute(THEME_ATTRIBUTE) === theme) return;

  root.setAttribute(SWITCHING_ATTRIBUTE, "");
  root.setAttribute(THEME_ATTRIBUTE, theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", browserThemeColor[theme]);
  // Wait for the new colours to paint before transitions come back
  requestAnimationFrame(() => requestAnimationFrame(() => root.removeAttribute(SWITCHING_ATTRIBUTE)));
}

export function setThemePreference(preference: ThemePreference) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // Not saved, but still applied for this visit
  }
  applyTheme(preference);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * Subscribes to preference changes from this tab and other tabs, and to the
 * operating system's scheme while "System" is chosen. Applies the theme
 * before notifying, so the document never lags behind the store.
 */
export function subscribeToThemePreference(onChange: () => void): () => void {
  const sync = () => {
    applyTheme(readThemePreference());
    onChange();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) sync();
  };
  const scheme = window.matchMedia(media.prefersDark);

  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  scheme.addEventListener("change", sync);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
    scheme.removeEventListener("change", sync);
  };
}
