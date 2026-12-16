"use client";

import { useEffect, useState } from "react";

import { HERO_CTA_SELECTOR } from "@/lib/file-route/markers";

/** Pages shorter than this share of the viewport show the bar at once. */
const SHORT_PAGE_RATIO = 0.65;
/** Where the hero buttons count as scrolled away. */
const CTA_HIDDEN_AT = 60;
/** Fallback hero button position on pages without one. */
const FALLBACK_CTA_BOTTOM = 420;

export interface PageScrollState {
  /** The mobile bottom bar shows once the hero's own buttons scroll away. */
  barVisible: boolean;
  /** Near the top or bottom of the page: the dock shows its labels. */
  nearEdge: boolean;
}

/** The visible hero call-to-action (hidden routes stay in the DOM). */
function visibleHeroCta(): Element | null {
  for (const element of document.querySelectorAll(HERO_CTA_SELECTOR)) {
    if (element instanceof HTMLElement && element.offsetParent !== null) return element;
  }
  return null;
}

function readState(): PageScrollState {
  const viewport = window.innerHeight;
  const scrollY = window.scrollY;
  const pageHeight = document.documentElement.scrollHeight;
  const shortPage = viewport >= pageHeight * SHORT_PAGE_RATIO;
  const cta = visibleHeroCta();
  const ctaBottom = cta ? cta.getBoundingClientRect().bottom : FALLBACK_CTA_BOTTOM - scrollY;
  return {
    barVisible: shortPage || ctaBottom < CTA_HIDDEN_AT,
    nearEdge: scrollY < 80 || scrollY + viewport > pageHeight - 120,
  };
}

export function usePageScrollState(pathname: string): PageScrollState {
  const [state, setState] = useState<PageScrollState>({ barVisible: false, nearEdge: true });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = readState();
        setState((current) =>
          current.barVisible === next.barVisible && current.nearEdge === next.nearEdge ? current : next,
        );
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
    // Re-measure when the route changes: the hero is a different element
  }, [pathname]);

  return state;
}
