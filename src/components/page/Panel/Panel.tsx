import { cx } from "@/lib/cx";

import styles from "./Panel.module.css";

interface PanelProps {
  title?: string;
  className?: string;
  children: React.ReactNode;
}

/** A tinted, rounded block that groups a list or two columns. */
export function Panel({ title, className, children }: PanelProps) {
  return (
    <div className={cx(styles.panel, className)}>
      {title && <h2 className={styles.title}>{title}</h2>}
      {children}
    </div>
  );
}

/** Two lists side by side inside a panel, each with a small heading. */
export function PanelColumns({ columns }: { columns: ReadonlyArray<{ title: string; content: React.ReactNode }> }) {
  return (
    <div className={styles.columns}>
      {columns.map((column) => (
        <div key={column.title}>
          <h3 className={styles.columnTitle}>{column.title}</h3>
          {column.content}
        </div>
      ))}
    </div>
  );
}
