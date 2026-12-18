/**
 * Colours the browser uses for its own interface (address bar, overscroll)
 * around the page. Metadata cannot read CSS custom properties, so these
 * mirror --color-surface in tokens.css for each scheme: keep them in sync.
 */
export const browserThemeColor = {
  light: "#ffffff",
  dark: "#0c1512",
} as const;
