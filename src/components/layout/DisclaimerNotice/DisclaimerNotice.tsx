"use client";

import { useEffect, useId, useRef, useSyncExternalStore } from "react";

import { MAIN_CONTENT_ID } from "@/components/layout/SkipLink/SkipLink";
import { Button, ButtonLink } from "@/components/ui/Button/Button";
import { Container } from "@/components/ui/Container/Container";
import { routes } from "@/config/routes";
import { disclaimerNotice as content } from "@/content/legal";
import { acceptDisclaimer, readDisclaimerAccepted, subscribeToDisclaimer } from "@/lib/disclaimer-store";

import styles from "./DisclaimerNotice.module.css";

/** Set on <html> while the bar shows, so the help dock can sit above it. */
const OFFSET_PROPERTY = "--notice-offset";

/**
 * A slim bar along the foot of the screen with the site disclaimer, shown
 * until the visitor accepts it. It is a labelled region, not a modal: the page stays usable.
 * The server renders nothing (it cannot know the choice), so the notice
 * appears right after hydration and never flashes for returning visitors.
 */
export function DisclaimerNotice() {
  const accepted = useSyncExternalStore(subscribeToDisclaimer, readDisclaimerAccepted, () => true);
  const titleId = useId();
  const regionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const region = regionRef.current;
    if (accepted || !region) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty(OFFSET_PROPERTY, `${region.offsetHeight}px`);
    });
    observer.observe(region);
    return () => {
      observer.disconnect();
      root.style.removeProperty(OFFSET_PROPERTY);
    };
  }, [accepted]);

  if (accepted) return null;

  const accept = () => {
    // Keyboard users would otherwise lose their place when the notice closes
    const hadFocus = regionRef.current?.contains(document.activeElement) ?? false;
    acceptDisclaimer();
    if (hadFocus) document.getElementById(MAIN_CONTENT_ID)?.focus({ preventScroll: true });
  };

  return (
    <section ref={regionRef} className={styles.notice} aria-labelledby={titleId} data-surface="inverse">
      <Container variant="chrome" className={styles.inner}>
        <p className={styles.text}>
          <strong id={titleId} className={styles.title}>
            {content.title}
          </strong>{" "}
          {content.text}
        </p>
        <div className={styles.actions}>
          <ButtonLink href={routes.disclaimer} variant="outlineLight" className={styles.button}>
            {content.readMore}
          </ButtonLink>
          <Button className={styles.button} onClick={accept}>
            {content.accept}
          </Button>
        </div>
      </Container>
    </section>
  );
}
