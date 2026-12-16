import { cx } from "@/lib/cx";

import styles from "./PointsList.module.css";

interface PointsListProps {
  items: readonly string[];
  /** Hollow points without a connecting line, for things that are excluded. */
  excluded?: boolean;
  className?: string;
}

export function PointsList({ items, excluded, className }: PointsListProps) {
  return (
    <ul className={cx(styles.list, excluded && styles.excluded, className)}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
