import { BigText } from "@/components/page/BigText/BigText";
import { Container } from "@/components/ui/Container/Container";
import { Station } from "@/components/ui/Station/Station";
import type { ServiceDocs } from "@/content/services";

import { DocumentChecklist } from "../DocumentChecklist/DocumentChecklist";
import { StayTimeline } from "../StayTimeline/StayTimeline";
import styles from "./ServiceDocsSection.module.css";

/** What the visitor needs: a tickable checklist, or the residency stay rule. */
export function ServiceDocsSection({ docs }: { docs: ServiceDocs }) {
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.side}>
          <Station alignToHeading />
          <h2>{docs.title}</h2>
          {docs.kind === "checklist" && docs.intro && <p className={styles.intro}>{docs.intro}</p>}
          {docs.kind === "checklist" && docs.note && <p className={styles.soft}>{docs.note}</p>}
        </div>

        {docs.kind === "checklist" ? (
          <DocumentChecklist items={docs.items} />
        ) : (
          <div>
            <StayTimeline startLabel={docs.startLabel} endLabel={docs.endLabel} />
            <BigText className={styles.rule}>{docs.body}</BigText>
            <a className={styles.source} href={docs.source.href} target="_blank" rel="noopener">
              {docs.source.label}
            </a>
          </div>
        )}
      </Container>
    </section>
  );
}
