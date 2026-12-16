import { Marquee } from "@/components/ui/Marquee/Marquee";
import { partnersContent } from "@/content/partners";
import { cx } from "@/lib/cx";

import { PartnerTile } from "../PartnerTile/PartnerTile";
import styles from "./PartnersList.module.css";

/** The free zones and authorities Clarity Point partners with, as a moving logo strip. */
export function PartnersList({ className }: { className?: string }) {
  const { lead, partners, more, marquee } = partnersContent;

  return (
    <div className={cx(styles.panel, className)}>
      <p className={styles.lead}>{lead}</p>
      <Marquee label={marquee.label} className={styles.marquee}>
        {partners.map((partner) => (
          <PartnerTile key={partner.name} partner={partner} />
        ))}
      </Marquee>
      <p className={styles.more}>&hellip;{more}.</p>
    </div>
  );
}
