import { Container } from "@/components/ui/Container/Container";
import { cx } from "@/lib/cx";
import { routeMarker } from "@/lib/file-route/markers";

import styles from "./InverseBand.module.css";

interface InverseBandProps {
  /** Left column: usually the heading and a button. */
  aside: React.ReactNode;
  children: React.ReactNode;
  /** Align columns to the top (text) or the centre (a data list). */
  align?: "start" | "center";
  className?: string;
}

/** A navy band in two columns. The file line switches colours across it. */
export function InverseBand({ aside, children, align = "center", className }: InverseBandProps) {
  return (
    <section className={cx(styles.band, className)} data-surface="inverse" {...routeMarker.navy}>
      <Container variant="inverse" className={cx(styles.inner, align === "start" && styles.alignStart)}>
        <div>{aside}</div>
        <div>{children}</div>
      </Container>
    </section>
  );
}
