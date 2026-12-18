import { CopyAddressButton } from "@/components/contact/CopyAddressButton/CopyAddressButton";
import { siteConfig } from "@/config/site";
import { contactContent } from "@/content/contact";

import styles from "./OfficeDetails.module.css";

/**
 * Where the team works. The client asked for the area only, so there is no
 * street address, map or directions link; visits are by appointment.
 */
export function OfficeDetails() {
  const { office, team } = contactContent;

  return (
    <div className={styles.panel}>
      <div>
        <h2 className={styles.title}>{office.title}</h2>
        <address className={styles.address}>
          {siteConfig.office.lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
        <p className={styles.note}>{office.note}</p>
      </div>
      <div className={styles.side}>
        <dl className={styles.hours}>
          <dt>{team.hours}</dt>
          <dd>{siteConfig.hours.label}</dd>
        </dl>
        <CopyAddressButton label={office.copy} copiedLabel={office.copied} text={siteConfig.office.copyText} />
      </div>
    </div>
  );
}
