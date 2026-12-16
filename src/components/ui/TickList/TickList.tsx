import { cx } from "@/lib/cx";

import styles from "./TickList.module.css";

interface TickListProps {
  items: readonly string[];
  /** compact: smaller text and ticks, for cards. */
  size?: "regular" | "compact";
  className?: string;
}

/** A plain list of included items, each marked with a tick. */
export function TickList({ items, size = "regular", className }: TickListProps) {
  return (
    <ul className={cx(styles.list, size === "compact" && styles.compact, className)}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
