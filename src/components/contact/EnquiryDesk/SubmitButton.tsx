import { buttonClassName } from "@/components/ui/Button/Button";

import styles from "./EnquiryDesk.module.css";

/** Stays focusable while sending (aria-disabled), so focus is not lost. */
export function SubmitButton({ label, sending }: { label: string; sending: boolean }) {
  return (
    <button type="submit" className={buttonClassName({}, styles.submit)} aria-disabled={sending || undefined}>
      {label}
      <span className={sending ? styles.sending : styles.arrow} aria-hidden="true" />
    </button>
  );
}
