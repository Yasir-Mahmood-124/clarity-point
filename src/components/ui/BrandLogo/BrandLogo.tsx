import { siteConfig } from "@/config/site";
import { brand } from "@/content/brand";
import { cx } from "@/lib/cx";

import styles from "./BrandLogo.module.css";

interface BrandLogoProps {
  /**
   * full: the client's complete lockup (Arabic name, CLARITYPOINT, the
   * company line and the tagline between two rules).
   * compact: Arabic name and CLARITYPOINT only, for the header, where the
   * two small lines would be too small to read.
   */
  variant?: "full" | "compact";
  /** On a deep green surface: drawn in gold. */
  onInverse?: boolean;
  /** Sizing from the parent (set a width; the height follows). */
  className?: string;
}

/*
 * The logo rebuilt as vector from the client's artwork
 * (client-provided/clarity-point-logo-refernce.jpeg). Like the original,
 * every line is justified to the same width (textLength), so the lockup
 * keeps its shape at any size. The colour comes from --color-logo, so it
 * follows the theme: deep green on light pages, gold on dark ones.
 */
const WIDTH = 1080;

export function BrandLogo({ variant = "compact", onInverse = false, className }: BrandLogoProps) {
  const full = variant === "full";
  const height = full ? 352 : 240;

  return (
    <svg
      className={cx(styles.logo, onInverse && styles.onInverse, className)}
      viewBox={`0 0 ${WIDTH} ${height}`}
      role="img"
      aria-label={siteConfig.name}
      focusable="false"
    >
      <text
        className={styles.arabic}
        x={WIDTH / 2}
        y="78"
        textAnchor="middle"
        direction="rtl"
        textLength={WIDTH}
        lengthAdjust="spacingAndGlyphs"
        fontSize="92"
        aria-hidden="true"
      >
        {brand.arabicName}
      </text>
      <text
        className={styles.name}
        x={WIDTH / 2}
        y="234"
        textAnchor="middle"
        textLength={WIDTH}
        lengthAdjust="spacingAndGlyphs"
        fontSize="166"
        aria-hidden="true"
      >
        {brand.wordmark}
      </text>
      {full && (
        <>
          <text
            className={styles.line}
            x={WIDTH / 2}
            y="290"
            textAnchor="middle"
            textLength={WIDTH - 12}
            lengthAdjust="spacing"
            fontSize="40"
            aria-hidden="true"
          >
            {brand.companyLine}
          </text>
          <rect x="70" y="324" width="200" height="5" fill="currentColor" />
          <text
            className={styles.line}
            x={WIDTH / 2}
            y="338"
            textAnchor="middle"
            textLength="500"
            lengthAdjust="spacing"
            fontSize="31"
            aria-hidden="true"
          >
            {brand.tagline}
          </text>
          <rect x="810" y="324" width="200" height="5" fill="currentColor" />
        </>
      )}
    </svg>
  );
}
