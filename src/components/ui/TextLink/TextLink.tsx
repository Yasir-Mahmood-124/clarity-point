import type { ComponentPropsWithoutRef } from "react";

import { cx } from "@/lib/cx";

import styles from "./TextLink.module.css";

type TextLinkProps = ComponentPropsWithoutRef<"a"> & { onInverse?: boolean };

/**
 * An underlined text link for external or placeholder destinations
 * (licence verification, social profiles). Internal routes use next/link.
 */
export function TextLink({ onInverse, className, ...props }: TextLinkProps) {
  return <a className={cx(styles.link, onInverse && styles.onInverse, className)} {...props} />;
}
