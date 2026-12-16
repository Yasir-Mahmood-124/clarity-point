import { cx } from "@/lib/cx";

import styles from "./ExperienceStat.module.css";

interface ExperienceStatProps {
  value: string;
  label: string;
  tagline: string;
  className?: string;
}

/** A navy card with the years of experience and the company tagline. */
export function ExperienceStat({ value, label, tagline, className }: ExperienceStatProps) {
  return (
    <div className={cx(styles.card, className)}>
      <p className={styles.stat}>
        <span className={styles.value}>{value}</span>
        <span className={styles.label}>{label}</span>
      </p>
      <p className={styles.tagline}>{tagline}</p>
    </div>
  );
}
