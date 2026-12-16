import { ExampleFile } from "@/components/home/ExampleFile/ExampleFile";
import { Container } from "@/components/ui/Container/Container";
import { Station } from "@/components/ui/Station/Station";
import { howContent } from "@/content/how";

import styles from "./ExampleCase.module.css";

/** A worked, fictional example beside the interactive example file. */
export function ExampleCase() {
  const { example } = howContent;

  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <Station className={styles.station} />
        <div className={styles.panel}>
          <div className={styles.text}>
            <span className={styles.label}>{example.label}</span>
            <h2 className={styles.title}>{example.title}</h2>
            {example.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ExampleFile variant="flat" />
        </div>
      </Container>
    </section>
  );
}
