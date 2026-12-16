import { cx } from "@/lib/cx";

import { FieldError } from "./FieldError";
import styles from "./TextField.module.css";

interface TextFieldProps {
  id: string;
  name: string;
  label: React.ReactNode;
  value: string;
  onChange: (value: string) => void;
  /** Help under the label. In a two-column row, pass "" to keep rows aligned. */
  hint?: string;
  optional?: string;
  error?: string;
  /** Show a tick once the value is valid. */
  valid?: boolean;
  required?: boolean;
  multiline?: boolean;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  maxLength?: number;
  /** Style the label as a step heading. */
  labelClassName?: string;
}

/** A labelled text input or textarea with hint, error and a valid tick. */
export function TextField({
  id,
  name,
  label,
  value,
  onChange,
  hint,
  optional,
  error,
  valid,
  required,
  multiline,
  type = "text",
  autoComplete,
  maxLength,
  labelClassName,
}: TextFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = `${id}-error`;
  const common = {
    id,
    name,
    value,
    maxLength,
    className: styles.control,
    "aria-required": required || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": [hintId, error ? errorId : undefined].filter(Boolean).join(" ") || undefined,
  };

  return (
    <div className={cx(styles.field, error && styles.invalid, valid && !error && styles.valid)}>
      <label className={cx(styles.label, labelClassName)} htmlFor={id}>
        {label}
        {optional && <span className={styles.optional}> {optional}</span>}
      </label>
      {hint === "" ? (
        <small className={styles.spacer} aria-hidden="true" data-hint-spacer="" />
      ) : (
        hint && (
          <small className={styles.hint} id={hintId}>
            {hint}
          </small>
        )
      )}
      {multiline ? (
        <textarea {...common} rows={4} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <span className={styles.wrap}>
          <input
            {...common}
            type={type}
            autoComplete={autoComplete}
            onChange={(event) => onChange(event.target.value)}
          />
        </span>
      )}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
