import Link from "next/link";
import { Fragment } from "react";

import { Container } from "@/components/ui/Container/Container";
import { legalNav } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { PRIVACY_EMAIL_TOKEN, type LegalPage } from "@/content/legal";

import styles from "./LegalLayout.module.css";

/** Turns the privacy email placeholder in legal copy into a mail link. */
function renderText(text: string) {
  const parts = text.split(PRIVACY_EMAIL_TOKEN);
  const { href, display } = siteConfig.contact.privacyEmail;
  return parts.map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <a href={href}>{display}</a>}
      {part}
    </Fragment>
  ));
}

/** A legal page: the other legal pages on the side, the document beside them. */
export function LegalLayout({ page, href }: { page: LegalPage; href: string }) {
  return (
    <section>
      <Container variant="even" className={styles.inner}>
        <aside className={styles.aside}>
          <nav aria-label="Legal pages" className={styles.nav}>
            {legalNav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={item.href === href ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <article className={styles.article}>
          <h1 className={styles.title}>{page.title}</h1>
          {page.sections.map((section, index) => (
            <Fragment key={section.title ?? index}>
              {section.title && <h2 className={styles.heading}>{section.title}</h2>}
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{renderText(paragraph)}</p>
              ))}
            </Fragment>
          ))}
        </article>
      </Container>
    </section>
  );
}
