import { Container } from "@/components/ui/Container/Container";
import { FaqList } from "@/components/ui/FaqList/FaqList";
import { Station } from "@/components/ui/Station/Station";
import type { FaqItem } from "@/content/faqs";

import styles from "./FaqSection.module.css";

interface FaqSectionProps {
  title: string;
  items: readonly FaqItem[];
  id?: string;
  /** Put a point of the file line beside the heading (inner pages). */
  withStation?: boolean;
}

/** Questions and answers, with the heading kept in view on wide screens. */
export function FaqSection({ title, items, id, withStation = false }: FaqSectionProps) {
  return (
    <section className={styles.section} id={id}>
      <Container className={styles.inner}>
        <div className={styles.side}>
          {withStation && <Station alignToHeading />}
          <h2 className={styles.title}>{title}</h2>
        </div>
        <FaqList items={items} />
      </Container>
    </section>
  );
}
