import styles from "./MissionStatement.module.css";

interface MissionStatementProps {
  text: string;
  /** The closing aim, set apart as the statement's conclusion. */
  aim: string;
}

/** The mission on a tinted panel, opened by a quotation mark. */
export function MissionStatement({ text, aim }: MissionStatementProps) {
  return (
    <blockquote className={styles.panel}>
      <span className={styles.mark} aria-hidden="true">
        &ldquo;
      </span>
      <p className={styles.text}>{text}</p>
      <p className={styles.aim}>{aim}</p>
    </blockquote>
  );
}
