import { Container } from "@/components/ui/Container/Container";
import { Photo } from "@/components/ui/Photo/Photo";
import { Station } from "@/components/ui/Station/Station";
import { homeContent } from "@/content/home";

import styles from "./Audience.module.css";

/** Who the service is for. */
export function Audience() {
  const { audience } = homeContent;

  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.text}>
          <Station />
          <h2>{audience.title}</h2>
          <ul className={styles.list}>
            {audience.items.map((item) => (
              <li key={item.who}>
                <b>{item.who}</b> {item.text}
              </li>
            ))}
          </ul>
        </div>
        <Photo
          photo={audience.image.key}
          position={audience.image.position}
          className={styles.photo}
          sizes="(max-width: 1023px) 100vw, 468px"
        />
      </Container>
    </section>
  );
}
