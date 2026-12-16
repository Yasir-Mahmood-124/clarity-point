import { cx } from "@/lib/cx";

import styles from "./BigText.module.css";

interface BigTextProps {
  children: React.ReactNode;
  /** Muted colour and a smaller size, for supporting statements. */
  tone?: "default" | "muted";
  className?: string;
}

/** A large statement paragraph. */
export function BigText({ children, tone = "default", className }: BigTextProps) {
  return <p className={cx(styles.big, tone === "muted" && styles.muted, className)}>{children}</p>;
}
