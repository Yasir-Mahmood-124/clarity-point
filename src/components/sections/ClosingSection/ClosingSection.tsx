import Image from "next/image";

import { CtaButton } from "@/components/help/CtaButton";
import { ButtonGroup } from "@/components/ui/ButtonGroup/ButtonGroup";
import { Container } from "@/components/ui/Container/Container";
import { Note } from "@/components/ui/Note/Note";
import { primaryCtas, waitingInUae } from "@/content/common";
import { brandImages } from "@/content/images";
import type { CtaLink } from "@/content/services";
import { cx } from "@/lib/cx";
import { routeMarker } from "@/lib/file-route/markers";

import styles from "./ClosingSection.module.css";

interface ClosingSectionProps {
  /** Inner pages leave more room above, where the line turns across. */
  variant?: "home" | "page";
  title?: string;
  /** Pass null to leave the supporting sentence out. */
  text?: string | null;
  /** The first is the primary button; any others are secondary. */
  ctas?: readonly CtaLink[];
}

/** The last section of a page: where the file line ends, in the logo's pin. */
export function ClosingSection({
  variant = "home",
  title = waitingInUae.title,
  text = waitingInUae.text,
  ctas = [primaryCtas.consult, primaryCtas.quote],
}: ClosingSectionProps) {
  return (
    <section className={cx(styles.section, variant === "page" && styles.page)} {...routeMarker.endSection}>
      <Container className={styles.inner}>
        <div {...routeMarker.endInner}>
          <h2 className={styles.title}>{title}</h2>
          {text && <p className={styles.text}>{text}</p>}
          <ButtonGroup className={cx(!text && styles.spaced)}>
            {ctas.map((cta, index) => (
              <CtaButton key={cta.label} cta={cta} variant={index === 0 ? "primary" : "secondary"} />
            ))}
          </ButtonGroup>
          <Note />
        </div>
        <div className={styles.mark} {...routeMarker.mark}>
          <Image
            className={styles.markImage}
            src={brandImages.mark.src}
            alt=""
            sizes="(max-width: 699px) 112px, (max-width: 1023px) 124px, 212px"
          />
          <span className={styles.end} {...routeMarker.end} />
        </div>
      </Container>
    </section>
  );
}
