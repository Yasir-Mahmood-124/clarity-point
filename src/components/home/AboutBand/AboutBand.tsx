import { ButtonLink } from "@/components/ui/Button/Button";
import { Container } from "@/components/ui/Container/Container";
import { Photo } from "@/components/ui/Photo/Photo";
import { mainNav, routes } from "@/config/routes";
import { homeContent } from "@/content/home";

import styles from "./AboutBand.module.css";

const aboutLabel = mainNav.find((item) => item.href === routes.about)?.label ?? "About Us";

/** Who we are, with a link to the full About page. */
export function AboutBand() {
  const { about } = homeContent;

  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <Photo
          photo={about.image.key}
          position={about.image.position}
          className={styles.photo}
          sizes="(max-width: 1023px) 100vw, 556px"
          pointEnd
        />
        <div className={styles.text}>
          <p className="eyebrow">{about.label}</p>
          <h2>{about.title}</h2>
          <p className={styles.body}>{about.text}</p>
          <ButtonLink href={routes.about} variant="secondary">
            {aboutLabel}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
