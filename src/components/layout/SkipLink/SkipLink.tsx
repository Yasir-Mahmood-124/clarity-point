import styles from "./SkipLink.module.css";

export const MAIN_CONTENT_ID = "main";

/** First stop for keyboard users: jumps past the header to the page content. */
export function SkipLink() {
  return (
    <a className={styles.skip} href={`#${MAIN_CONTENT_ID}`}>
      Skip to content
    </a>
  );
}
