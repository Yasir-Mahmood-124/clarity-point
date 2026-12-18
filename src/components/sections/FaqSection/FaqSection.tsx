import { Container } from "@/components/ui/Container/Container";
import { FaqList } from "@/components/ui/FaqList/FaqList";
import type { FaqItem } from "@/content/faqs";

import styles from "./FaqSection.module.css";

interface FaqSectionProps {
  title: string;
  items: readonly FaqItem[];
  id?: string;
}

/** Questions and answers, with the heading kept in view on wide screens. */
export function FaqSection({ title, items, id }: FaqSectionProps) {
  return (
    <section className={styles.section} id={id}>
      <Container className={styles.inner}>
        <div className={styles.side}>
          <h2 className={styles.title}>{title}</h2>
        </div>
        <FaqList items={items} />
      </Container>
    </section>
  );
}
