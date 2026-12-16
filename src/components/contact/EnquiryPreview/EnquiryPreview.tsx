import Image from "next/image";

import { brandImages } from "@/content/images";
import { cx } from "@/lib/cx";

import styles from "./EnquiryPreview.module.css";

interface EnquiryPreviewProps {
  labels: { title: string; request: string; service: string; about: string; replyTo: string };
  request: string;
  service?: string;
  about?: string;
  replyTo?: string;
  /** Completed steps, 1 to 4, and whether everything is ready to send. */
  steps: number;
  complete: boolean;
}

/** A card that fills in as the visitor writes. Visual only: hidden from screen readers. */
export function EnquiryPreview({ labels, request, service, about, replyTo, steps, complete }: EnquiryPreviewProps) {
  const progress = complete ? 1 : (steps - 1) * 0.23;

  return (
    <div className={styles.card} aria-hidden="true">
      <b className={styles.title}>{labels.title}</b>
      <div
        className={cx(styles.track, complete && styles.complete)}
        style={{ "--progress": progress } as React.CSSProperties}
      >
        <u />
        {[1, 2, 3, 4].map((step) => (
          <i key={step} className={cx(step <= steps && styles.reached)} />
        ))}
        <Image className={styles.mark} src={brandImages.mark.src} alt="" sizes="38px" />
      </div>
      <dl className={styles.list}>
        <Row label={labels.request} value={request} width="0%" />
        <Row label={labels.service} value={service} width="58%" />
        <Row label={labels.about} value={about} width="84%" lined />
        <Row label={labels.replyTo} value={replyTo} width="66%" />
      </dl>
    </div>
  );
}

function Row({ label, value, width, lined }: { label: string; value?: string; width: string; lined?: boolean }) {
  return (
    <div className={cx(lined && styles.lined)}>
      <dt>{label}</dt>
      <dd>
        {value ? (
          <span>{value}</span>
        ) : (
          <em className={styles.placeholder} style={{ "--width": width } as React.CSSProperties} />
        )}
      </dd>
    </div>
  );
}
