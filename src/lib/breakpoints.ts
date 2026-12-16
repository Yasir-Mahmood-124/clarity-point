/**
 * Breakpoints for logic that runs in JavaScript. They match the values
 * documented in styles/tokens.css and used in the CSS Modules.
 */
export const media = {
  /** Tablet and phone: the panel becomes a sheet and the bottom bar shows. */
  narrow: "(max-width: 1023px)",
  /** Wide enough for the dock labels to show beside the dock. */
  dockLabels: "(min-width: 1240px)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
  /** The operating system's colour scheme, followed by the "System" theme. */
  prefersDark: "(prefers-color-scheme: dark)",
} as const;
