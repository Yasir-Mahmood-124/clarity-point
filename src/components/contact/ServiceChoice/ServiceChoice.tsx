import { Photo } from "@/components/ui/Photo/Photo";
import type { EnquiryService } from "@/config/routes";
import type { PhotoKey } from "@/content/images";
import { cx } from "@/lib/cx";

import styles from "./ServiceChoice.module.css";

interface ServiceChoiceProps {
  options: ReadonlyArray<{ id: EnquiryService; label: string; thumbnail?: PhotoKey }>;
  value: EnquiryService | "";
  onChange: (service: EnquiryService) => void;
  invalid?: boolean;
  describedBy?: string;
}

/** The services as large radio cards with a thumbnail. */
export function ServiceChoice({ options, value, onChange, invalid, describedBy }: ServiceChoiceProps) {
  return (
    <div className={cx(styles.grid, invalid && styles.invalid)}>
      {options.map((option) => (
        <label key={option.id} className={cx(styles.option, !option.thumbnail && styles.wide)}>
          <input
            type="radio"
            name="service"
            value={option.id}
            checked={value === option.id}
            onChange={() => onChange(option.id)}
            aria-describedby={describedBy}
          />
          {option.thumbnail && (
            <Photo
              photo={option.thumbnail}
              className={styles.thumb}
              imageClassName={styles.image}
              sizes="62px"
              decorative
              as="span"
            />
          )}
          <b className={styles.name}>{option.label}</b>
          <i className={styles.check} aria-hidden="true" />
        </label>
      ))}
    </div>
  );
}
