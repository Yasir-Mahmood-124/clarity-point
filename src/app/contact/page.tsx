import type { Metadata } from "next";

import { ContactPicker } from "@/components/contact/ContactPicker/ContactPicker";
import { EnquiryDesk } from "@/components/contact/EnquiryDesk/EnquiryDesk";
import { OfficeMap } from "@/components/contact/OfficeMap/OfficeMap";
import { PageHero } from "@/components/page/PageHero/PageHero";
import { Container } from "@/components/ui/Container/Container";
import { ENQUIRY_ANCHOR, routes } from "@/config/routes";
import { contactContent as content } from "@/content/contact";

import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  alternates: { canonical: routes.contact },
};

export default function ContactPage() {
  return (
    <>
      <PageHero title={content.hero.title} lead={content.hero.lead} image={content.hero.image} withStation={false} compact />
      <ContactPicker />

      <section className={styles.enquiry} id={ENQUIRY_ANCHOR}>
        <Container className={styles.enquiryInner}>
          <h2 className={styles.enquiryTitle}>{content.form.title}</h2>
          <EnquiryDesk />
        </Container>
      </section>

      <section className={styles.office}>
        <Container className={styles.officeInner}>
          <OfficeMap />
        </Container>
      </section>
    </>
  );
}
