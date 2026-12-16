import { ArrowLink } from "@/components/ui/ArrowLink/ArrowLink";
import { ButtonLink } from "@/components/ui/Button/Button";
import { Container } from "@/components/ui/Container/Container";
import { Photo } from "@/components/ui/Photo/Photo";
import { Station } from "@/components/ui/Station/Station";
import { routes } from "@/config/routes";
import { homeContent } from "@/content/home";
import { services } from "@/content/services";

import styles from "./ServiceGrid.module.css";

/**
 * The four services as cards; each whole card links to its service page.
 * "More services" leads to the full list on the services page.
 */
export function ServiceGrid() {
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <Station alignToHeading />
        <h2>{homeContent.services.title}</h2>
        <div className={styles.grid}>
          {services.map((service) => (
            <article key={service.id} className={styles.card}>
              <Photo
                photo={service.card.image.key}
                position={service.card.image.position}
                className={styles.photo}
                imageClassName={styles.image}
                sizes="(max-width: 699px) 100vw, (max-width: 1239px) 50vw, 280px"
              />
              <h3 className={styles.name}>{service.name}</h3>
              <p className={styles.question}>{service.card.question}</p>
              <p className={styles.answer}>{service.card.answer}</p>
              <ArrowLink href={service.href} className={styles.link} stretched>
                {service.card.linkLabel}
              </ArrowLink>
            </article>
          ))}
        </div>
        <ButtonLink href={routes.services} variant="secondary" className={styles.more}>
          {homeContent.services.moreLabel}
        </ButtonLink>
      </Container>
    </section>
  );
}
