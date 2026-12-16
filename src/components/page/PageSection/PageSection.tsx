import { Container } from "@/components/ui/Container/Container";
import { Station } from "@/components/ui/Station/Station";
import { cx } from "@/lib/cx";

import styles from "./PageSection.module.css";

interface PageSectionProps {
  /** The section heading. Leave out when the children supply their own. */
  title?: string;
  /** Put a point of the file line beside the heading. */
  withStation?: boolean;
  /**
   * split: heading (and any `aside`) on the left, children on the right.
   * stack: heading above the children.
   */
  layout?: "stack" | "split";
  /** Shown under the heading in the split layout. */
  aside?: React.ReactNode;
  /** Extra room above, after a navy band. */
  spacedTop?: boolean;
  id?: string;
  className?: string;
  children?: React.ReactNode;
}

/** A standard inner-page section. */
export function PageSection({
  title,
  withStation = true,
  layout = "stack",
  aside,
  spacedTop = false,
  id,
  className,
  children,
}: PageSectionProps) {
  const heading = title && (
    <>
      {withStation && <Station alignToHeading />}
      <h2>{title}</h2>
    </>
  );

  return (
    <section className={cx(styles.section, spacedTop && styles.spacedTop, className)} id={id}>
      {layout === "split" ? (
        <Container className={cx(styles.inner, styles.split)}>
          <div className={styles.side}>
            {heading}
            {aside}
          </div>
          {children}
        </Container>
      ) : (
        <Container className={styles.inner}>
          {heading}
          {children}
        </Container>
      )}
    </section>
  );
}
