import type { ComponentPropsWithoutRef } from "react";

import { cx } from "@/lib/cx";

import styles from "./ButtonGroup.module.css";

/** A row of buttons that stack full width on phones. */
export function ButtonGroup({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cx(styles.group, className)} {...props} />;
}
