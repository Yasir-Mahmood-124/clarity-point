import { cx } from "@/lib/cx";

import styles from "./StepNode.module.css";

interface StepNodeProps {
  number: number;
  /** inverse: on a navy band. light: on a white page. */
  tone: "inverse" | "light";
  className?: string;
}

/** A numbered step marker. */
export function StepNode({ number, tone, className }: StepNodeProps) {
  return (
    <span className={cx(styles.node, styles[tone], className)} aria-hidden="true">
      {number}
    </span>
  );
}
