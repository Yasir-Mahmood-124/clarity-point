import { Container } from "@/components/ui/Container/Container";
import { Station } from "@/components/ui/Station/Station";
import { homeContent } from "@/content/home";

import { PromiseIllustration } from "./PromiseIllustration";
import styles from "./Promises.module.css";

export function Promises() {
  const { promises } = homeContent;

  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <Station alignToHeading />
        <h2>{promises.title}</h2>
        <ul className={styles.list}>
          {promises.items.map((item) => (
            <li key={item.icon}>
              <PromiseIllustration icon={item.icon} />
              <b className={styles.title}>{item.title}</b>
              <p className={styles.text}>{item.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
