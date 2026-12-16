import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { cx } from "@/lib/cx";

import styles from "./ArrowLink.module.css";

type ArrowLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  /** White text, for use on navy bands. */
  onInverse?: boolean;
  /** Extends the click target to the nearest positioned ancestor (a card). */
  stretched?: boolean;
};

export function ArrowLink({ onInverse, stretched, className, children, ...props }: ArrowLinkProps) {
  return (
    <Link
      className={cx(styles.link, onInverse && styles.onInverse, stretched && styles.stretched, className)}
      {...props}
    >
      {children}
      <i className={styles.arrow} aria-hidden="true" />
    </Link>
  );
}
