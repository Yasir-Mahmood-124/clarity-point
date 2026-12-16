"use client";

import { useEffect, useState, type RefObject } from "react";

/** A stage counts as current once its top passes this share of the viewport. */
const SPY_LINE = 0.45;
const SHORT_PAGE_RATIO = 0.65;

/**
 * Index of the stage the reader is on: the last one whose top has passed the
 * spy line. Updated on scroll and resize, once per frame.
 */
export function useCurrentStage(stageRefs: RefObject<Array<HTMLElement | null>>): number {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * SPY_LINE;
      let index = 0;
      stageRefs.current.forEach((element, i) => {
        if (element && element.getBoundingClientRect().top < line) index = i;
      });
      // When most of the page fits on screen, scroll position says nothing
      if (window.innerHeight >= document.documentElement.scrollHeight * SHORT_PAGE_RATIO) index = 0;
      setCurrent(index);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [stageRefs]);

  return current;
}
