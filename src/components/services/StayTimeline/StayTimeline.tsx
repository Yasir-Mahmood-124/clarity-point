import styles from "./StayTimeline.module.css";

interface StayTimelineProps {
  startLabel: string;
  endLabel: string;
}

/** A line from the day you leave to the limit. Decorative: the text says the same. */
export function StayTimeline({ startLabel, endLabel }: StayTimelineProps) {
  return (
    <div className={styles.day} aria-hidden="true">
      <i className={styles.start} />
      <i className={styles.limit} />
      <span className={styles.startLabel}>{startLabel}</span>
      <b className={styles.limitLabel}>{endLabel}</b>
    </div>
  );
}
