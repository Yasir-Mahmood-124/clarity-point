import type { Partner } from "@/content/partners";

import styles from "./PartnerTile.module.css";

/** Logo area in rem²: logos of any shape get the same visual weight. */
const LOGO_AREA = 15;
const MAX_HEIGHT = 4.25;
const MAX_WIDTH = 10.5;

/** Width and height (rem) that give a logo of this aspect ratio LOGO_AREA. */
function logoSize(width: number, height: number) {
  const ratio = width / height;
  let h = Math.min(Math.sqrt(LOGO_AREA / ratio), MAX_HEIGHT);
  let w = h * ratio;
  if (w > MAX_WIDTH) {
    w = MAX_WIDTH;
    h = w / ratio;
  }
  return { width: `${w.toFixed(3)}rem`, height: `${h.toFixed(3)}rem` };
}

/**
 * One partner as a list item: its official logo drawn as a single-colour
 * mark in a theme colour, or its name as a wordmark when there is no logo.
 */
export function PartnerTile({ partner }: { partner: Partner }) {
  const { logo, name } = partner;

  if (!logo) {
    return (
      <li className={styles.tile}>
        <span className={styles.wordmark}>{name}</span>
      </li>
    );
  }

  const size = logoSize(logo.width, logo.height);
  return (
    <li className={styles.tile}>
      <span
        role="img"
        aria-label={name}
        className={styles.logo}
        style={
          {
            "--logo-src": `url(${logo.src})`,
            "--logo-width": size.width,
            "--logo-height": size.height,
          } as React.CSSProperties
        }
      />
    </li>
  );
}
