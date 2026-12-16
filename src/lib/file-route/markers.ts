/**
 * Data attributes that mark the elements the file line is drawn through.
 * Sections spread these onto their elements; FileRoute queries them.
 */
export const routeMarker = {
  hero: { "data-route-hero": "" },
  visual: { "data-route-visual": "" },
  start: { "data-route-start": "" },
  navy: { "data-route-navy": "" },
  endSection: { "data-route-end-section": "" },
  endInner: { "data-route-end-inner": "" },
  mark: { "data-route-mark": "" },
  end: { "data-route-end": "" },
  node: { "data-route-node": "" },
} as const;

export const STATION_ATTR = "data-route-station";
export const ALIGN_ATTR = "data-route-align";

export const routeSelector = {
  hero: "[data-route-hero]",
  visual: "[data-route-visual]",
  start: "[data-route-start]",
  navy: "[data-route-navy]",
  endSection: "[data-route-end-section]",
  endInner: "[data-route-end-inner]",
  mark: "[data-route-mark]",
  end: "[data-route-end]",
  node: "[data-route-node]",
  station: `[${STATION_ATTR}]`,
  endStation: `[${STATION_ATTR}="end"]`,
  aligned: `[${ALIGN_ATTR}]`,
  point: `[${STATION_ATTR}],[data-route-node]`,
} as const;

/** Set on stations and nodes once the line has reached them. */
export const ACTIVE_ATTR = "data-active";

/**
 * Marks a page's main hero buttons. The mobile bottom bar appears once they
 * have scrolled out of view, so the same actions are never shown twice.
 */
export const heroCtaMarker = { "data-hero-cta": "" } as const;
export const HERO_CTA_SELECTOR = "[data-hero-cta]";
