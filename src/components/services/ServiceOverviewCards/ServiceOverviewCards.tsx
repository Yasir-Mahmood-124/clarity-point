import { ArrowLink } from "@/components/ui/ArrowLink/ArrowLink";
import { Photo } from "@/components/ui/Photo/Photo";
import { services } from "@/content/services";

import styles from "./ServiceOverviewCards.module.css";

/** Every service with who it suits and what the client receives. */
export function ServiceOverviewCards() {
  return (
    <div className={styles.grid}>
      {services.map((service) => (
        <article key={service.id} className={styles.card}>
          <Photo
            photo={service.overview.image.key}
            position={service.overview.image.position}
            className={styles.photo}
            imageClassName={styles.image}
            sizes="(max-width: 1023px) 100vw, 580px"
          />
          <h3 className={styles.name}>{service.name}</h3>
          <dl className={styles.facts}>
            <div>
              <dt>Best for</dt>
              <dd>{service.overview.bestFor}</dd>
            </div>
            <div>
              <dt>What you receive</dt>
              <dd>{service.overview.youReceive}</dd>
            </div>
          </dl>
          <ArrowLink href={service.href} className={styles.link} stretched>
            {service.card.linkLabel}
          </ArrowLink>
        </article>
      ))}
    </div>
  );
}
