import { AlertIcon } from "@/components/ui/icons";

import styles from "./TextField.module.css";

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p className={styles.error} id={id}>
      <AlertIcon />
      <span>{message}</span>
    </p>
  );
}
