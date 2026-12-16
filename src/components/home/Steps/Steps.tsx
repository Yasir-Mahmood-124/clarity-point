import { ArrowLink } from "@/components/ui/ArrowLink/ArrowLink";
import { Container } from "@/components/ui/Container/Container";
import { StepNode } from "@/components/ui/StepNode/StepNode";
import { routes } from "@/config/routes";
import { homeContent } from "@/content/home";
import { routeMarker } from "@/lib/file-route/markers";

import styles from "./Steps.module.css";

/** Navy band: the three steps, which the file line weaves through. */
export function Steps() {
  const { steps } = homeContent;

  return (
    <section className={styles.band} data-surface="inverse" {...routeMarker.navy}>
      <Container variant="inverse" className={styles.inner}>
        <h2>{steps.title}</h2>
        <ol className={styles.list}>
          {steps.items.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <StepNode number={index + 1} tone="inverse" className={styles.node} />
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
            </li>
          ))}
        </ol>
        <ArrowLink href={routes.howItWorks} onInverse className={styles.cta}>
          {steps.linkLabel}
        </ArrowLink>
      </Container>
    </section>
  );
}
