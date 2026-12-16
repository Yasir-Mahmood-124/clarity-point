import { Container } from "@/components/ui/Container/Container";
import { Photo } from "@/components/ui/Photo/Photo";
import { Station } from "@/components/ui/Station/Station";
import type { ImageRef } from "@/content/services";
import { cx } from "@/lib/cx";

import { Breadcrumb, type Crumb } from "../Breadcrumb/Breadcrumb";
import styles from "./PageHero.module.css";

interface PageHeroProps {
  title: string;
  lead: string;
  image: ImageRef;
  breadcrumb?: readonly Crumb[];
  /** Buttons under the lead. Mark them with heroCtaMarker. */
  actions?: React.ReactNode;
  /** Put the first point of the file line beside the title. */
  withStation?: boolean;
  /** A shorter photo and even gutters on phones (contact page). */
  compact?: boolean;
}

/** Inner page header: title and lead beside a photo. */
export function PageHero({
  title,
  lead,
  image,
  breadcrumb,
  actions,
  withStation = true,
  compact = false,
}: PageHeroProps) {
  return (
    <section className={cx(styles.hero, compact && styles.compact)}>
      <Container className={styles.inner} mobileGutter={compact ? "even" : "default"}>
        <div className={styles.text}>
          {breadcrumb && <Breadcrumb items={breadcrumb} />}
          {withStation && <Station alignToHeading />}
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.lead}>{lead}</p>
          {actions}
        </div>
        <Photo
          photo={image.key}
          position={image.position}
          className={styles.photo}
          sizes="(max-width: 1023px) 100vw, 500px"
          preload
        />
      </Container>
    </section>
  );
}
