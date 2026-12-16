import { CheckIcon } from "@/components/ui/icons";
import { cx } from "@/lib/cx";

import styles from "./FormStep.module.css";

interface FormStepProps {
  /** done: the step is complete. error: it has a problem to fix. */
  state?: "done" | "error";
  children: React.ReactNode;
}

/** One step of the enquiry: a point on the line that runs down the form. */
export function FormStep({ state, children }: FormStepProps) {
  return (
    <div className={cx(styles.step, state === "done" && styles.done, state === "error" && styles.error)}>
      <span className={styles.dot} aria-hidden="true">
        <CheckIcon className={styles.tick} />
      </span>
      {children}
    </div>
  );
}

/** The heading of a step, as a legend or a label. */
export const stepTitleClass = styles.title;
