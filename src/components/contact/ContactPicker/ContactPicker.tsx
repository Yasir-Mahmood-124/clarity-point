import { ButtonLink } from "@/components/ui/Button/Button";
import { Container } from "@/components/ui/Container/Container";
import { contactHref } from "@/config/routes";
import { contactContent } from "@/content/contact";
import { heroCtaMarker } from "@/lib/file-route/markers";

import styles from "./ContactPicker.module.css";

/** Choose a consultation or a quote; each opens the form below with that choice. */
export function ContactPicker() {
  return (
    <section className={styles.section}>
      <Container className={styles.inner} mobileGutter="even">
        <ul className={styles.list}>
          {contactContent.picker.map((option, index) => (
            <li key={option.mode} className={styles.card}>
              <h2 className={styles.title}>{option.title}</h2>
              <p className={styles.text}>{option.text}</p>
              <ButtonLink
                href={contactHref(option.mode)}
                variant={index === 0 ? "primary" : "secondaryOnTint"}
                className={styles.button}
                {...(index === 0 ? heroCtaMarker : {})}
              >
                {option.cta}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
