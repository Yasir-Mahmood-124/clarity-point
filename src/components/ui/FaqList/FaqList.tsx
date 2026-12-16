"use client";

import { useId, useState } from "react";

import type { FaqItem } from "@/content/faqs";
import { cx } from "@/lib/cx";

import styles from "./FaqList.module.css";

interface FaqListProps {
  items: readonly FaqItem[];
  className?: string;
}

/** Accordion of questions. The first answer starts open, as in the design. */
export function FaqList({ items, className }: FaqListProps) {
  const baseId = useId();
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set([0]));

  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <ul className={className}>
      {items.map((item, index) => {
        const isOpen = open.has(index);
        const answerId = `${baseId}-answer-${index}`;
        return (
          <li key={item.question} className={cx(styles.item, isOpen && styles.open)}>
            <h3 className={styles.heading}>
              <button
                type="button"
                className={styles.toggle}
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => toggle(index)}
              >
                {item.question}
                <span className={styles.sign} aria-hidden="true" />
              </button>
            </h3>
            <div className={styles.answer} id={answerId}>
              <div>
                <p>{item.answer}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
