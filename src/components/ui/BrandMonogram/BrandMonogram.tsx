import { cx } from "@/lib/cx";

import styles from "./BrandMonogram.module.css";

interface BrandMonogramProps {
  /** Accessible name; leave empty when the monogram is decorative. */
  label?: string;
  className?: string;
}

/** Drawn in the logo's thin geometric strokes; shared with app/icon.svg. */
export const MONOGRAM_PATHS = {
  c: "M32.24 23.51A12 12 0 1 0 32.24 40.49",
  p: "M39.75 44V20H45.75A6.5 6.5 0 0 1 45.75 33H39.75",
} as const;

/**
 * "CP" in gold on deep green, the colours of the client's logo and cards.
 * Used where a small square brand mark is needed (avatars, map pin).
 */
export function BrandMonogram({ label, className }: BrandMonogramProps) {
  return (
    <svg
      className={cx(styles.monogram, className)}
      viewBox="0 0 64 64"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      focusable="false"
    >
      <rect className={styles.tile} width="64" height="64" rx="6" />
      <path className={styles.stroke} d={MONOGRAM_PATHS.c} />
      <path className={styles.stroke} d={MONOGRAM_PATHS.p} />
    </svg>
  );
}
