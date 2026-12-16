"use client";

import { useEffect, useRef } from "react";

import { ButtonLink } from "@/components/ui/Button/Button";
import { RouteDoneIcon } from "@/components/ui/icons";
import { routes } from "@/config/routes";
import { contactContent } from "@/content/contact";

import styles from "./EnquirySent.module.css";

/** Shown in place of the form once the enquiry has been delivered. */
export function EnquirySent() {
  const heading = useRef<HTMLHeadingElement>(null);
  const { sent } = contactContent.form;

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div className={styles.sent} role="status">
      <RouteDoneIcon className={styles.mark} />
      <h2 ref={heading} tabIndex={-1} className={styles.title}>
        {sent.title}
      </h2>
      <p className={styles.text}>{sent.text}</p>
      <ButtonLink href={routes.home} variant="secondaryOnTint">
        {sent.back}
      </ButtonLink>
    </div>
  );
}
