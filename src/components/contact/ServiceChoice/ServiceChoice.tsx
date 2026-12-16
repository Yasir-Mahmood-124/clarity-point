import { CategoryIcon } from "@/components/ui/CategoryIcon/CategoryIcon";
import { Photo } from "@/components/ui/Photo/Photo";
import type { EnquiryService } from "@/config/routes";
import type { ServiceOption } from "@/content/contact";
import { cx } from "@/lib/cx";

import styles from "./ServiceChoice.module.css";

interface ServiceChoiceProps {
  options: readonly ServiceOption[];
  value: EnquiryService | "";
  onChange: (service: EnquiryService) => void;
  invalid?: boolean;
  describedBy?: string;
}

/** The services as large radio cards with a thumbnail or an icon tile. */
export function ServiceChoice({ options, value, onChange, invalid, describedBy }: ServiceChoiceProps) {
  return (
    <div className={cx(styles.grid, invalid && styles.invalid)}>
      {options.map((option) => (
        <label key={option.id} className={cx(styles.option, !option.thumbnail && !option.icon && styles.wide)}>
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
          {option.icon && (
            <span className={styles.iconTile}>
              <CategoryIcon name={option.icon} />
            </span>
          )}
          <b className={styles.name}>{option.label}</b>
          <i className={styles.check} aria-hidden="true" />
        </label>
      ))}
    </div>
  );
}
