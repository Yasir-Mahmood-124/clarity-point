"use client";

import { useId } from "react";

import { MonitorIcon, MoonIcon, SunIcon } from "@/components/ui/icons";
import { themeSwitcher } from "@/content/common";
import { useThemePreference } from "@/hooks/useThemePreference";
import { cx } from "@/lib/cx";
import { THEME_PREFERENCES, type ThemePreference } from "@/lib/theme";

import styles from "./ThemeSwitcher.module.css";

const icons: Record<ThemePreference, typeof SunIcon> = {
  light: SunIcon,
  dark: MoonIcon,
  system: MonitorIcon,
};

interface ThemeSwitcherProps {
  /**
   * compact: icons only, for the desktop navigation bar.
   * full: a labelled row, for the mobile menu.
   */
  variant: "compact" | "full";
  className?: string;
}

/**
 * Light, Dark or System theme. A native radio group, so it works with arrow
 * keys and reads as one choice to screen readers.
 */
export function ThemeSwitcher({ variant, className }: ThemeSwitcherProps) {
  const name = useId();
  const [preference, setPreference] = useThemePreference();
  const compact = variant === "compact";

  return (
    <fieldset className={cx(styles.switcher, styles[variant], className)}>
      <legend className={compact ? "visually-hidden" : styles.legend}>{themeSwitcher.legend}</legend>
      <div className={styles.options}>
        {THEME_PREFERENCES.map((option) => {
          const Icon = icons[option];
          const label = themeSwitcher.options[option];
          return (
            <label key={option} className={styles.option} title={compact ? label : undefined}>
              <input
                type="radio"
                name={name}
                value={option}
                checked={preference === option}
                onChange={() => setPreference(option)}
                className={styles.input}
              />
              <Icon className={styles.icon} />
              <span className={compact ? "visually-hidden" : undefined}>{label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
