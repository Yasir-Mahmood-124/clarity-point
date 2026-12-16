import { useId } from "react";

import type { EnquiryMode } from "@/config/routes";
import { cx } from "@/lib/cx";

import styles from "./ModeSwitch.module.css";

interface ModeSwitchProps {
  value: EnquiryMode;
  labels: Record<EnquiryMode, string>;
  onChange: (mode: EnquiryMode) => void;
}

const MODES: readonly EnquiryMode[] = ["consult", "quote"];

/** Consultation or quote: one thumb slides between the two. */
export function ModeSwitch({ value, labels, onChange }: ModeSwitchProps) {
  const name = useId();
  return (
    <div className={cx(styles.switch, value === "quote" && styles.second)}>
      {MODES.map((mode) => (
        <label key={mode}>
          <input
            type="radio"
            name={name}
            value={mode}
            checked={value === mode}
            onChange={() => onChange(mode)}
          />
          <span>{labels[mode]}</span>
        </label>
      ))}
    </div>
  );
}
