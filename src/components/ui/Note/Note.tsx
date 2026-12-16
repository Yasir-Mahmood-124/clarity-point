import { firstMessageNote } from "@/content/common";
import { cx } from "@/lib/cx";

import styles from "./Note.module.css";

interface NoteProps {
  children?: React.ReactNode;
  className?: string;
}

/** Small muted note. Defaults to the "do not send ID documents" reminder. */
export function Note({ children = firstMessageNote, className }: NoteProps) {
  return <p className={cx(styles.note, className)}>{children}</p>;
}
