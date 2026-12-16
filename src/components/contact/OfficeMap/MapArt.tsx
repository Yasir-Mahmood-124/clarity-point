import { MAP_BLOCKS } from "./blocks";
import styles from "./OfficeMap.module.css";

/** Street grid lines, every 118 units across and 92 units down. */
const VERTICAL = Array.from({ length: 16 }, (_, i) => -900 + i * 118);
const HORIZONTAL = Array.from({ length: 20 }, (_, i) => -874 + i * 92);

/** Sheikh Zayed Road, running past the office. */
const MAIN_ROAD = "M187 838L1087 138";

/**
 * An illustrated street map in the site's colours. It is not a survey: it
 * only shows the office (816, 291) on a short street off Sheikh Zayed Road.
 * "Get directions" opens the real address in a map app.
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
      <path className={styles.street} d={MAIN_ROAD} strokeWidth="40" />
      <path className={styles.mainRoad} d={MAIN_ROAD} strokeWidth="27" />
      <path className={styles.street} d={MAIN_ROAD} strokeWidth="2" />
      <path
        className={styles.way}
        d="M816 291L838 319"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text transform="translate(905 255) rotate(-37.9)" style={{ fontSize: 14 }}>
        Sheikh Zayed Road
      </text>
    </svg>
  );
}
