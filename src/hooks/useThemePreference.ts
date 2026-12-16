"use client";

import { useSyncExternalStore } from "react";

import { DEFAULT_THEME_PREFERENCE, type ThemePreference } from "@/lib/theme";
import { readThemePreference, setThemePreference, subscribeToThemePreference } from "@/lib/theme-store";

/**
 * The visitor's theme choice and a setter. The server renders the default;
 * the saved choice takes over right after hydration (the document itself is
 * already themed by the head script, so nothing flashes).
 */
export function useThemePreference(): [ThemePreference, (preference: ThemePreference) => void] {
  const preference = useSyncExternalStore<ThemePreference>(
    subscribeToThemePreference,
    readThemePreference,
    () => DEFAULT_THEME_PREFERENCE,
  );
  return [preference, setThemePreference];
}
