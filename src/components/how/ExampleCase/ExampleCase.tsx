import { Container } from "@/components/ui/Container/Container";
import { howContent } from "@/content/how";

import styles from "./ExampleCase.module.css";

/** A worked, fictional example: the heading beside the story. */
export function ExampleCase() {
  const { example } = howContent;

  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.panel}>
          <div>
            <p className="eyebrow">{example.label}</p>
            <h2 className={styles.title}>{example.title}</h2>
          </div>
          <div className={styles.text}>
            {example.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
