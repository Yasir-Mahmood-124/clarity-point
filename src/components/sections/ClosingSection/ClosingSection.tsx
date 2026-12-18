import { CtaButton } from "@/components/help/CtaButton";
import { ButtonGroup } from "@/components/ui/ButtonGroup/ButtonGroup";
import { Container } from "@/components/ui/Container/Container";
import { Note } from "@/components/ui/Note/Note";
import { primaryCtas, waitingInUae } from "@/content/common";
import type { CtaLink } from "@/content/services";

import styles from "./ClosingSection.module.css";

interface ClosingSectionProps {
  title?: string;
  /** Pass null to leave the supporting sentence out. */
  text?: string | null;
  /** The first is the primary button; any others are outlined. */
  ctas?: readonly CtaLink[];
}

/** The last section of a page: a contained deep green panel with the next step. */
export function ClosingSection({
  title = waitingInUae.title,
  text = waitingInUae.text,
  ctas = [primaryCtas.consult, primaryCtas.quote],
}: ClosingSectionProps) {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.panel} data-surface="inverse">
          <div>
            <span className={styles.rule} aria-hidden="true" />
            <h2 className={styles.title}>{title}</h2>
            {text && <p className={styles.text}>{text}</p>}
          </div>
          <div className={styles.actions}>
            <ButtonGroup className={styles.buttons}>
              {ctas.map((cta, index) => (
                <CtaButton key={cta.label} cta={cta} variant={index === 0 ? "light" : "outlineLight"} />
              ))}
            </ButtonGroup>
            <Note className={styles.note} />
          </div>
        </div>
      </Container>
    </section>
  );
}
