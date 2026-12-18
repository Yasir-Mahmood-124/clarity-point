/**
 * Marks a page's main hero buttons. The mobile bottom bar appears once they
 * have scrolled out of view, so the same actions are never shown twice.
 */
export const heroCtaMarker = { "data-hero-cta": "" } as const;
export const HERO_CTA_SELECTOR = "[data-hero-cta]";
