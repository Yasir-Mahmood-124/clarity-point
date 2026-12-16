"use client";

import { WhatsAppTrigger } from "@/components/help/WhatsAppTrigger";
import { siteConfig } from "@/config/site";
import { contactContent } from "@/content/contact";
import { useOfficeStatus } from "@/hooks/useOfficeStatus";
import { cx } from "@/lib/cx";

import styles from "./TeamContacts.module.css";

/** Direct ways to reach the team, with business hours and whether we are open now. */
export function TeamContacts() {
  const { team } = contactContent;
  const { contact, hours } = siteConfig;
  const status = useOfficeStatus();

  return (
    <div>
      <h2 className={styles.title}>{team.title}</h2>
      <ul className={styles.list}>
        <li>
          <WhatsAppTrigger className={styles.link}>
            <span>{team.whatsapp}</span>
            <b>{contact.whatsapp.display}</b>
          </WhatsAppTrigger>
        </li>
        <li>
          <a className={styles.link} href={contact.phone.href}>
            <span>{team.call}</span>
            <b>{contact.phone.display}</b>
          </a>
        </li>
        <li>
          <a className={styles.link} href={contact.email.href}>
            <span>{team.email}</span>
            <b>{contact.email.display}</b>
          </a>
        </li>
        <li className={styles.hours}>
          <div>
            <span>{team.hours}</span>
            <b>{hours.label}</b>
            {status && (
              <span className={styles.status}>
                <i className={cx(status.open && styles.open)} aria-hidden="true" />
                {status.text}
              </span>
            )}
          </div>
        </li>
      </ul>
    </div>
  );
}
