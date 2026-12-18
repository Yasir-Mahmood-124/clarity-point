import { Container } from "@/components/ui/Container/Container";
import { homeContent } from "@/content/home";

import styles from "./KeyFacts.module.css";

/** Large figures in a row, each with a short label, as on the reference sites. */
export function KeyFacts() {
  return (
    <section className={styles.section} aria-label={homeContent.facts.label}>
      <Container>
        <dl className={styles.list}>
          {homeContent.facts.items.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt className={styles.label}>{fact.label}</dt>
              <dd className={styles.value}>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
