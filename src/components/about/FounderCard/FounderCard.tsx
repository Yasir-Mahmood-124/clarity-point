import { Photo } from "@/components/ui/Photo/Photo";
import type { FounderProfile } from "@/content/about";

import styles from "./FounderCard.module.css";

/** The founder's profile, with a portrait or, until one is supplied, a monogram. */
export function FounderCard({ founder }: { founder: FounderProfile }) {
  return (
    <article className={styles.card} aria-label={`${founder.name}, ${founder.role}`}>
      {founder.photo ? (
        <Photo
          photo={founder.photo.key}
          position={founder.photo.position}
          className={styles.portrait}
          sizes="(max-width: 699px) 104px, (max-width: 1023px) 176px, 240px"
        />
      ) : (
        <div className={styles.portrait} aria-hidden="true">
          <span className={styles.monogram}>{founder.monogram}</span>
        </div>
      )}
      <div className={styles.body}>
        <p className={styles.role}>{founder.role}</p>
        <h3 className={styles.name}>{founder.name}</h3>
        <p className={styles.text}>{founder.text}</p>
      </div>
    </article>
  );
}
