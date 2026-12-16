import { cx } from "@/lib/cx";
import { ALIGN_ATTR, STATION_ATTR } from "@/lib/file-route/markers";

import styles from "./Station.module.css";

interface StationProps {
  /** Sits on the end side of its block (used where the line turns). */
  side?: "start" | "end";
  /**
   * Keep the point level with the first line of the nearest heading in the
   * same parent. Measured by the file line on the client.
   */
  alignToHeading?: boolean;
  /** Placement overrides from the parent's styles. */
  className?: string;
}

/** A point on the file line. The FileRoute component activates it on scroll. */
export function Station({ side = "start", alignToHeading = false, className }: StationProps) {
  return (
    <span
      className={cx(styles.station, side === "end" && styles.end, className)}
      {...{ [STATION_ATTR]: side }}
      {...(alignToHeading ? { [ALIGN_ATTR]: "" } : {})}
      aria-hidden="true"
    />
  );
}
