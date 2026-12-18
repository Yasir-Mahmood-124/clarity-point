import { Container } from "@/components/ui/Container/Container";

import styles from "./LeadHero.module.css";

/** Inner page header without a photo: a title and a lead paragraph. */
export function LeadHero({ title, lead }: { title: string; lead: string }) {
  return (
    <section className={styles.hero}>
      <Container className={styles.inner}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.lead}>{lead}</p>
      </Container>
    </section>
  );
}
