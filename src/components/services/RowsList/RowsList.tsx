import { cx } from "@/lib/cx";

import styles from "./RowsList.module.css";

/** A plain list divided by hairlines. */
export function RowsList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cx(styles.rows, className)}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
