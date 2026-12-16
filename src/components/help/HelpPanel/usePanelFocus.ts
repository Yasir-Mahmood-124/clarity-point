"use client";

import { useEffect, useRef, type KeyboardEvent, type RefObject } from "react";

import type { HelpTab } from "../HelpProvider";

const FOCUSABLE = 'a[href], button:not([disabled]), textarea, input, [tabindex]:not([tabindex="-1"])';

interface PanelFocusOptions {
  isOpen: boolean;
  tab: HelpTab;
  /** True when the panel is a full-screen sheet and so behaves as a modal. */
  isNarrow: boolean;
  panelRef: RefObject<HTMLElement | null>;
  askInputRef: RefObject<HTMLTextAreaElement | null>;
  openerRef: RefObject<HTMLElement | null>;
  close: () => void;
}

/**
 * Focus handling for the help panel: move focus in on open, give it back on
 * close, trap it while the panel is a modal sheet, and lock page scrolling
 * behind that sheet.
 */
export function usePanelFocus({ isOpen, tab, isNarrow, panelRef, askInputRef, openerRef, close }: PanelFocusOptions) {
  const wasOpen = useRef(false);

  // Move focus into the panel when it opens, and back to the opener when it closes
  useEffect(() => {
    if (isOpen && !wasOpen.current) {
      const timer = window.setTimeout(() => {
        if (tab === "ask" && !isNarrow && askInputRef.current) askInputRef.current.focus();
        else panelRef.current?.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus();
      }, 60);
      wasOpen.current = true;
      return () => window.clearTimeout(timer);
    }
    if (!isOpen && wasOpen.current) {
      wasOpen.current = false;
      const opener = openerRef.current;
      openerRef.current = null;
      if (opener?.isConnected) {
        const timer = window.setTimeout(() => opener.focus(), 30);
        return () => window.clearTimeout(timer);
      }
    }
  }, [isOpen, tab, isNarrow, panelRef, askInputRef, openerRef]);

  // The sheet covers the page on small screens: stop the page scrolling behind it
  useEffect(() => {
    if (!isOpen || !isNarrow) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [isOpen, isNarrow]);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== "Tab" || !isNarrow || !panelRef.current) return;

    const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (element) => element.offsetParent !== null,
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return { onKeyDown };
}
