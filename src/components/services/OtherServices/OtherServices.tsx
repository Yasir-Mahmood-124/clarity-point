import Link from "next/link";

import { Container } from "@/components/ui/Container/Container";
import { Photo } from "@/components/ui/Photo/Photo";
import type { ServiceId } from "@/config/routes";
import { otherServices } from "@/content/services";

import styles from "./OtherServices.module.css";

/** Links to the services other than the current one. */
export function OtherServices({ current }: { current: ServiceId }) {
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <h2 className={styles.title}>Other services</h2>
        <div className={styles.list}>
          {otherServices(current).map((service) => (
            <Link key={service.id} href={service.href} className={styles.link}>
              <Photo photo={service.thumbnail} className={styles.thumb} sizes="92px" decorative as="span" />
              {service.name}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
