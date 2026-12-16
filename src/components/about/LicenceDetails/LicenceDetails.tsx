import { siteConfig } from "@/config/site";

import styles from "./LicenceDetails.module.css";

/** The registered details of the company, for the licence band. */
export function LicenceDetails() {
  const { legalName, legalNameArabic, licence } = siteConfig;

  return (
    <dl className={styles.list}>
      <div>
        <dt>Legal name</dt>
        <dd>{legalName}</dd>
      </div>
      <div>
        <dt>Arabic name</dt>
        <dd lang="ar" dir="rtl" className={styles.arabic}>
          {legalNameArabic}
        </dd>
      </div>
      <div>
        <dt>Trade licence</dt>
        <dd>{licence.tradeLicence}</dd>
      </div>
      <div>
        <dt>DUL</dt>
        <dd>{licence.dul}</dd>
      </div>
    </dl>
  );
}
