import Link from "next/link";
import { Fragment } from "react";

import styles from "./Breadcrumb.module.css";

export interface Crumb {
  label: string;
  /** Leave out for the current page. */
  href?: string;
}

export function Breadcrumb({ items }: { items: readonly Crumb[] }) {
  return (
    <nav className={styles.crumb} aria-label="Breadcrumb">
      {items.map((item, index) => (
        <Fragment key={item.label}>
          {index > 0 && <i aria-hidden="true">›</i>}
          {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
        </Fragment>
      ))}
    </nav>
  );
}
