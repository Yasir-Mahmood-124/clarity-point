import { cx } from "@/lib/cx";

import styles from "./Marquee.module.css";

interface MarqueeProps {
  /** List items (<li>) to scroll. They are rendered twice for a seamless loop. */
  children: React.ReactNode;
  /** Accessible name of the list. */
  label: string;
  /** Seconds for one full loop. */
  duration?: number;
  className?: string;
}

/**
 * A row of items that drifts from left to right in an endless loop, in CSS
 * only. It pauses on hover and keyboard focus; with reduced motion it is a
 * static, wrapped list.
 */
export function Marquee({
  children,
  label,
  duration = 40,
  className,
}: MarqueeProps) {
  return (
    <div
      className={cx(styles.marquee, className)}
      style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
    >
      <div className={styles.viewport}>
        <div className={styles.track}>
          <ul className={styles.group} aria-label={label}>
            {children}
          </ul>
          {/* The copy that closes the loop: hidden from assistive technology */}
          <ul
            className={cx(styles.group, styles.copy)}
            aria-hidden="true"
            inert
          >
            {children}
          </ul>
        </div>
      </div>
    </div>
  );
}
