import { ButtonLink } from "@/components/ui/Button/Button";
import { ButtonGroup } from "@/components/ui/ButtonGroup/ButtonGroup";
import { Container } from "@/components/ui/Container/Container";
import { Note } from "@/components/ui/Note/Note";
import { Photo } from "@/components/ui/Photo/Photo";
import { TextLink } from "@/components/ui/TextLink/TextLink";
import { siteConfig } from "@/config/site";
import { primaryCtas, verifyLicenceLabel } from "@/content/common";
import { homeContent } from "@/content/home";
import { heroCtaMarker, routeMarker } from "@/lib/file-route/markers";

import { ExampleFile } from "../ExampleFile/ExampleFile";
import styles from "./HomeHero.module.css";

export function HomeHero() {
  const { hero } = homeContent;

  return (
    <section className={styles.hero} {...routeMarker.hero}>
      <Container className={styles.inner}>
        <div>
          <span className={styles.label}>{hero.label}</span>
          <h1 className={styles.title}>{hero.title}</h1>
          <p className={styles.lead}>{hero.lead}</p>
          <ButtonGroup {...heroCtaMarker}>
            <ButtonLink href={primaryCtas.consult.href}>{primaryCtas.consult.label}</ButtonLink>
            <ButtonLink href={primaryCtas.quote.href} variant="secondary">
              {primaryCtas.quote.label}
            </ButtonLink>
          </ButtonGroup>
          <Note />
          <div className={styles.trust}>
            <span>{siteConfig.yearsOfExperience} years of industry experience</span>
            <span>Dubai trade licence {siteConfig.licence.tradeLicence}</span>
            <TextLink href={siteConfig.licence.verifyUrl}>{verifyLicenceLabel}</TextLink>
          </div>
        </div>

        <div className={styles.visual} {...routeMarker.visual}>
          <Photo
            photo={hero.image.key}
            position={hero.image.position}
            className={styles.photo}
            sizes="(max-width: 699px) 100vw, (max-width: 1023px) calc(100vw - 104px), 464px"
            preload
          />
          <ExampleFile />
        </div>
      </Container>
    </section>
  );
}
