import { buttonClassName } from "@/components/ui/Button/Button";
import { Container } from "@/components/ui/Container/Container";
import { Photo } from "@/components/ui/Photo/Photo";
import { Station } from "@/components/ui/Station/Station";
import { siteConfig } from "@/config/site";
import { verifyLicenceLabel } from "@/content/common";
import { homeContent } from "@/content/home";

import styles from "./AboutBand.module.css";

/** Who we are, with the licence check. */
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
          <Station side="end" />
          <h2>{about.title}</h2>
          <p>{about.text}</p>
          <a className={buttonClassName({ variant: "secondary" })} href={siteConfig.licence.verifyUrl}>
            {verifyLicenceLabel}
          </a>
        </div>
      </Container>
    </section>
  );
}
