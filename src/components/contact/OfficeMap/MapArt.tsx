import { MAP_BLOCKS } from "./blocks";
import styles from "./OfficeMap.module.css";

/** Street grid lines, every 118 units across and 92 units down. */
const VERTICAL = Array.from({ length: 16 }, (_, i) => -900 + i * 118);
const HORIZONTAL = Array.from({ length: 20 }, (_, i) => -874 + i * 92);

const CANAL = "M300 -60C352 70 372 190 470 290S660 440 790 400 960 250 1060 238 1180 260 1260 330";
const SIDE_ROAD = "M560 284C660 350 720 350 790 326S930 186 1060 168 1200 190 1280 250";
const MAIN_ROAD = "M120 640L1020 -60";

/**
 * An illustrated map of Business Bay, drawn in the site's colours. The office
 * sits at (816, 291); the walking route runs there from the metro.
 */
export function MapArt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <g transform="translate(816 291) rotate(-34)">
        <g className={styles.blocks}>
          {MAP_BLOCKS.map(([x, y, width, height]) => (
            <rect key={`${x},${y}`} x={x} y={y} width={width} height={height} rx="7" />
          ))}
        </g>
        <g className={styles.streets} strokeWidth="9">
          {VERTICAL.map((x) => (
            <path key={`v${x}`} d={`M${x} -900V900`} />
          ))}
          {HORIZONTAL.map((y) => (
            <path key={`h${y}`} d={`M-900 ${y}H900`} />
          ))}
        </g>
      </g>
      <path className={styles.street} d={CANAL} strokeWidth="86" />
      <path className={styles.water} d={CANAL} strokeWidth="64" />
      <path className={styles.street} d={SIDE_ROAD} strokeWidth="17" />
      <path className={styles.street} d={MAIN_ROAD} strokeWidth="40" />
      <path className={styles.mainRoad} d={MAIN_ROAD} strokeWidth="27" />
      <path className={styles.street} d={MAIN_ROAD} strokeWidth="2" />
      <path
        className={styles.way}
        d="M700 189L750 252Q760 264 774 270L816 291"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className={styles.station} cx="700" cy="189" r="10" strokeWidth="5" />
      <text transform="translate(758 122) rotate(-37.9)" style={{ fontSize: 14 }}>
        Sheikh Zayed Road
      </text>
      <text className={styles.minor} x="684" y="172" textAnchor="end">
        Business Bay Metro
      </text>
      <text className={styles.waterLabel} transform="translate(664 412) rotate(6)">
        Dubai Water Canal
      </text>
      <text className={styles.area} x="896" y="378">
        Business Bay
      </text>
      <text className={`${styles.area} ${styles.minor}`} x="912" y="112">
        Downtown Dubai
      </text>
      <text transform="translate(930 226) rotate(-30)">Marasi Drive</text>
    </svg>
  );
}
