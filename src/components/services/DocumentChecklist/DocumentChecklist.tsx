"use client";

import { useState } from "react";

import styles from "./DocumentChecklist.module.css";

/**
 * A checklist the visitor can tick to see what they already have. Nothing is
 * stored or sent: it only helps them prepare.
 */
export function DocumentChecklist({ items }: { items: readonly string[] }) {
  const [ready, setReady] = useState<ReadonlySet<string>>(() => new Set());

  const toggle = (item: string, checked: boolean) =>
    setReady((current) => {
      const next = new Set(current);
      if (checked) next.add(item);
      else next.delete(item);
      return next;
    });

  return (
    <div className={styles.sheet}>
      {items.map((item) => (
        <label key={item} className={styles.item}>
          <input type="checkbox" checked={ready.has(item)} onChange={(event) => toggle(item, event.target.checked)} />
          {item}
        </label>
      ))}
      <p className={styles.count} role="status">
        <span>Tick what you already have</span>
        <b>
          {ready.size} of {items.length} ready
        </b>
      </p>
    </div>
  );
}
