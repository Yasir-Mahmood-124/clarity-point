import { ButtonLink } from "@/components/ui/Button/Button";
import { ButtonGroup } from "@/components/ui/ButtonGroup/ButtonGroup";
import { Container } from "@/components/ui/Container/Container";
import { Note } from "@/components/ui/Note/Note";
import { Photo } from "@/components/ui/Photo/Photo";
import { primaryCtas } from "@/content/common";
import { homeContent } from "@/content/home";
import { heroCtaMarker } from "@/lib/hero-cta";

import styles from "./HomeHero.module.css";

/**
 * Full-width photo hero. The photo says where the work happens (Dubai);
 * a deep green gradient keeps the white text readable over it.
 */
export function HomeHero() {
  const { hero } = homeContent;

  return (
    <section className={styles.hero} data-surface="inverse">
      <Photo
        photo={hero.image.key}
        position={hero.image.position}
        className={styles.photo}
        sizes="100vw"
        preload
      />
      <div className={styles.scrim} aria-hidden="true" />
      <Container className={styles.inner}>
        <div className={styles.text}>
          <p className="eyebrow">{hero.label}</p>
          <h1 className={styles.title}>{hero.title}</h1>
          <p className={styles.lead}>{hero.lead}</p>
          <ButtonGroup {...heroCtaMarker}>
            <ButtonLink href={primaryCtas.consult.href}>{primaryCtas.consult.label}</ButtonLink>
            <ButtonLink href={primaryCtas.quote.href} variant="outlineLight">
              {primaryCtas.quote.label}
            </ButtonLink>
          </ButtonGroup>
          <Note className={styles.note} />
        </div>
      </Container>
    </section>
  );
}
