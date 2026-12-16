"use client";

import { useRef, type CSSProperties } from "react";

import { exampleFile } from "@/content/common";
import { cx } from "@/lib/cx";
import { routeMarker } from "@/lib/file-route/markers";

import styles from "./ExampleFile.module.css";
import { useStagePlayback } from "./useStagePlayback";

/** Time the line takes to reach the next stage, and to rest on the last. */
const STAGE_DURATION_MS = 5000;
const STAGE_COUNT = exampleFile.stages.length;
/** Share of the track between two neighbouring stages, in percent. */
const STEP = 100 / STAGE_COUNT;

interface ExampleFileProps {
  /**
   * floating: overlaps the home hero photo and starts the file line.
   * flat: sits inside a panel beside text that already says it is fictional.
   */
  variant?: "floating" | "flat";
}

/**
 * A fictional file moving through its stages. The line keeps running from
 * Open to Completed and starts again; visitors can jump to any stage.
 */
export function ExampleFile({ variant = "floating" }: ExampleFileProps) {
  const flat = variant === "flat";
  const rootRef = useRef<HTMLDivElement>(null);
  const playback = useStagePlayback(STAGE_COUNT, rootRef);
  const { stage, change, cycle, running } = playback;
  const atEnd = stage === STAGE_COUNT - 1;

  const trackStyle = {
    "--progress": `${stage * STEP}%`,
    "--segment-start": `${STEP / 2 + stage * STEP}%`,
    // On the last stage the segment is empty and only times the rest
    "--segment-width": atEnd ? "0%" : `${STEP}%`,
    "--stage-duration": `${STAGE_DURATION_MS}ms`,
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className={cx(styles.file, flat && styles.flat)}
      role="group"
      aria-label={exampleFile.ariaLabel}
      {...(flat ? {} : routeMarker.start)}
    >
      <div className={styles.header}>
        {!flat && <span className={styles.label}>{exampleFile.label}</span>}
        <b className={styles.title}>{exampleFile.title}</b>
        <span>{exampleFile.subtitle}</span>
      </div>

      <div className={styles.stages} style={trackStyle} data-change={change}>
        <span className={styles.run} aria-hidden="true" />
        <span
          key={cycle}
          className={styles.segment}
          data-running={running || undefined}
          onAnimationEnd={playback.onSegmentEnd}
          aria-hidden="true"
        />
        {exampleFile.stages.map((item, index) => (
          <button
            key={item.name}
            type="button"
            className={cx(styles.stage, index <= stage && styles.done, index === stage && styles.now)}
            aria-pressed={index === stage}
            onClick={() => playback.select(index)}
          >
            <i aria-hidden="true" />
            {item.name}
          </button>
        ))}
      </div>

      {/* Announce changes the visitor makes, not every step of the loop */}
      <div className={styles.updates} aria-live={running ? "off" : "polite"}>
        {exampleFile.stages.map((item, index) => (
          <dl key={item.name} className={cx(styles.update, index === stage && styles.current)}>
            <div>
              <dt>What changed</dt>
              <dd>{item.whatChanged}</dd>
            </div>
            <div>
              <dt>Who acts next</dt>
              <dd>{item.whoActsNext}</dd>
            </div>
            <div>
              <dt>Next update</dt>
              <dd>{item.nextUpdate}</dd>
            </div>
          </dl>
        ))}
      </div>
    </div>
  );
}
