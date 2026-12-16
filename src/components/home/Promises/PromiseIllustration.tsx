import styles from "./Promises.module.css";

export type PromiseIcon = "costs" | "contact" | "updates";

/** Small line drawings for the three promises, coloured by design tokens. */
export function PromiseIllustration({ icon }: { icon: PromiseIcon }) {
  return (
    <svg className={styles.illustration} viewBox="0 0 120 56" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {icon === "costs" && (
        <>
          <path className={styles.strong} d="M3 10h62M3 28h44M3 46h54" />
          <path className={styles.soft} d="M85 10h32M67 28h50M77 46h40" />
        </>
      )}
      {icon === "contact" && (
        <>
          <path className={styles.soft} d="M3 6c24 0 22 22 46 22M3 50c24 0 22-22 46-22M3 28h46" />
          <path className={styles.soft} d="M62 28h55" />
          <circle className={styles.fill} cx="58" cy="28" r="12" />
        </>
      )}
      {icon === "updates" && (
        <>
          <path className={styles.strong} d="M10 28h50" />
          <path className={styles.soft} d="M60 28h40" />
          <circle className={styles.fill} cx="10" cy="28" r="8" />
          <circle className={styles.fill} cx="58" cy="28" r="8" />
          <circle className={styles.open} cx="107" cy="28" r="9.5" />
        </>
      )}
    </svg>
  );
}
