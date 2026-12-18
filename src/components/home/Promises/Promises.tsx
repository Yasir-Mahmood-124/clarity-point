import { Container } from "@/components/ui/Container/Container";
import { homeContent } from "@/content/home";

import styles from "./Promises.module.css";

/** The three working promises, as numbered columns under a fine gold rule. */
export function Promises() {
  const { promises } = homeContent;

  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <p className="eyebrow">{promises.label}</p>
        <h2 className={styles.heading}>{promises.title}</h2>
        <ol className={styles.list}>
          {promises.items.map((item, index) => (
            <li key={item.icon}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <b className={styles.title}>{item.title}</b>
              <p className={styles.text}>{item.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
