import { AwardIcon, GlobeIcon, LayersIcon, ShieldIcon, SlidersIcon, SpeedIcon } from "@/components/ui/icons";
import type { Reason, ReasonIcon } from "@/content/about";

import styles from "./ReasonsGrid.module.css";

const icons: Record<ReasonIcon, typeof AwardIcon> = {
  award: AwardIcon,
  globe: GlobeIcon,
  layers: LayersIcon,
  speed: SpeedIcon,
  sliders: SlidersIcon,
  shield: ShieldIcon,
};

/** The reasons to choose Clarity Point, each with a line icon. */
export function ReasonsGrid({ items }: { items: readonly Reason[] }) {
  return (
    <ul className={styles.grid}>
      {items.map((item) => {
        const Icon = icons[item.icon];
        return (
          <li key={item.name} className={styles.item}>
            <span className={styles.icon}>
              <Icon />
            </span>
            <h3 className={styles.name}>{item.name}</h3>
            <p className={styles.text}>{item.text}</p>
          </li>
        );
      })}
    </ul>
  );
}
