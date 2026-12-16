"use client";

import { useRef } from "react";

import { Container } from "@/components/ui/Container/Container";
import { PointsList } from "@/components/ui/PointsList/PointsList";
import { StepNode } from "@/components/ui/StepNode/StepNode";
import type { JourneyStage } from "@/content/how";
import { cx } from "@/lib/cx";
import { media } from "@/lib/breakpoints";

import styles from "./Journey.module.css";
import { useCurrentStage } from "./useCurrentStage";

/**
 * The three stages of a file, each a numbered point on the file line, with a
 * sticky navigation that follows the reader and jumps between stages.
 */
export function Journey({ stages }: { stages: readonly JourneyStage[] }) {
  const stageRefs = useRef<Array<HTMLElement | null>>([]);
  const current = useCurrentStage(stageRefs);

  const goTo = (index: number) => {
    const reduceMotion = window.matchMedia(media.reducedMotion).matches;
    stageRefs.current[index]?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div>
          {stages.map((stage, index) => (
            <div
              key={stage.name}
              className={styles.stage}
              ref={(element) => {
                stageRefs.current[index] = element;
              }}
            >
              <StepNode number={index + 1} tone="light" className={styles.node} />
              <h2 className={styles.title}>{stage.title}</h2>
              <PointsList items={stage.points} />
            </div>
          ))}
        </div>

        <nav className={styles.nav} aria-label="Stages">
          {stages.map((stage, index) => (
            <button
              key={stage.name}
              type="button"
              className={cx(index === current && styles.now, index < current && styles.past)}
              aria-current={index === current ? "step" : undefined}
              onClick={() => goTo(index)}
            >
              <i aria-hidden="true" />
              {stage.name}
            </button>
          ))}
        </nav>
      </Container>
    </section>
  );
}
