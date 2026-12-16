"use client";

import { useCallback, useEffect, useState, type RefObject } from "react";

import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePageVisible } from "@/hooks/usePageVisible";
import { media } from "@/lib/breakpoints";

/** How a stage was reached, which decides how the line gets there. */
export type StageChange = "start" | "auto" | "pick" | "loop";

interface PlaybackState {
  stage: number;
  change: StageChange;
  /** Bumped on every change so the running segment restarts from zero. */
  cycle: number;
}

export interface StagePlayback extends PlaybackState {
  /** True while the line is moving: in view, tab visible, motion allowed. */
  running: boolean;
  /** Jump straight to a stage; playback carries on from there. */
  select: (stage: number) => void;
  /** Call when the running segment has reached the next stage. */
  onSegmentEnd: () => void;
}

/**
 * Drives the example file's stages in a loop. The timing lives in CSS: a
 * segment of the line grows towards the next stage and its animationend
 * advances the stage, so pausing the animation pauses the logic with it.
 *
 * The loop runs only while the card is on screen and the tab is visible.
 * Visitors who prefer reduced motion get a still card and move it by hand.
 */
export function useStagePlayback(stageCount: number, rootRef: RefObject<HTMLElement | null>): StagePlayback {
  const last = stageCount - 1;
  const [state, setState] = useState<PlaybackState>({ stage: 0, change: "start", cycle: 0 });
  const reducedMotion = useMediaQuery(media.reducedMotion);
  const pageVisible = usePageVisible();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(root);
    return () => observer.disconnect();
  }, [rootRef]);

  const select = useCallback((stage: number) => {
    setState((current) => ({ stage, change: "pick", cycle: current.cycle + 1 }));
  }, []);

  const onSegmentEnd = useCallback(() => {
    setState((current) =>
      current.stage >= last
        ? { stage: 0, change: "loop", cycle: current.cycle + 1 }
        : { stage: current.stage + 1, change: "auto", cycle: current.cycle + 1 },
    );
  }, [last]);

  return {
    ...state,
    running: !reducedMotion && inView && pageVisible,
    select,
    onSegmentEnd,
  };
}
