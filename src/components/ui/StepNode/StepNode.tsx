import { cx } from "@/lib/cx";
import { routeMarker } from "@/lib/file-route/markers";

import styles from "./StepNode.module.css";

interface StepNodeProps {
  number: number;
  /** inverse: on a navy band. light: on a white page. */
  tone: "inverse" | "light";
  className?: string;
}

/** A numbered point on the file line. The FileRoute component activates it. */
export function StepNode({ number, tone, className }: StepNodeProps) {
  return (
    <span className={cx(styles.node, styles[tone], className)} {...routeMarker.node} aria-hidden="true">
      {number}
    </span>
  );
}
