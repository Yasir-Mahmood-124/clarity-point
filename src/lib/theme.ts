/**
 * Colour theme preference. The site renders in the light theme by default,
 * whatever the operating system uses. Visitors can choose Light, Dark or
 * System (follow the operating system); the choice is kept in localStorage.
 *
 * The resolved theme is written to <html data-theme="light|dark">, which is
 * what styles/tokens.css keys the dark theme on. This module has no browser
 * APIs so the server can import it; see theme-store.ts for the runtime.
 */
import { media } from "@/lib/breakpoints";
import { browserThemeColor } from "@/styles/browser-theme";

export const THEME_PREFERENCES = ["light", "dark", "system"] as const;
export type ThemePreference = (typeof THEME_PREFERENCES)[number];
export type ResolvedTheme = "light" | "dark";

export const DEFAULT_THEME_PREFERENCE = "light" satisfies ThemePreference;
/** The theme in the server-rendered HTML, before the head script runs. */
export const SERVER_THEME: ResolvedTheme = DEFAULT_THEME_PREFERENCE;
export const THEME_STORAGE_KEY = "clarity-point-theme";
/** Attribute on <html> holding the resolved theme. */
export const THEME_ATTRIBUTE = "data-theme";

export function isThemePreference(value: unknown): value is ThemePreference {
  return typeof value === "string" && (THEME_PREFERENCES as readonly string[]).includes(value);
}

/**
 * Script for the document <head>. It runs before the first paint and applies
 * the saved theme, so returning visitors never see a flash of the wrong one.
 * It mirrors applyTheme() in theme-store.ts; keep the two in step.
 */
export const themeInitScript = `(function(){try{
var p=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
if(${JSON.stringify(THEME_PREFERENCES)}.indexOf(p)<0)p=${JSON.stringify(DEFAULT_THEME_PREFERENCE)};
var t=p==="system"?(matchMedia(${JSON.stringify(media.prefersDark)}).matches?"dark":"light"):p;
document.documentElement.setAttribute(${JSON.stringify(THEME_ATTRIBUTE)},t);
var m=document.querySelector('meta[name="theme-color"]');
if(m)m.setAttribute("content",${JSON.stringify(browserThemeColor)}[t]);
}catch(e){}})()`.replace(/\n/g, "");
