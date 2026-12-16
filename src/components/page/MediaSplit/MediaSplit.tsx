import { Container } from "@/components/ui/Container/Container";
import { cx } from "@/lib/cx";

import styles from "./MediaSplit.module.css";

interface MediaSplitProps {
  /** A photo or map, on the start side. */
  media: React.ReactNode;
  children: React.ReactNode;
  /** Even gutters on phones (contact page). */
  evenOnMobile?: boolean;
  id?: string;
}

/** A photo or map beside a block of text. */
export function MediaSplit({ media, children, evenOnMobile = false, id }: MediaSplitProps) {
  return (
    <section className={styles.section} id={id}>
      <Container className={cx(styles.inner)} mobileGutter={evenOnMobile ? "even" : "default"}>
        {media}
        <div>{children}</div>
      </Container>
    </section>
  );
}
