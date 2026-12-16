"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";

export type HelpTab = "ask" | "whatsapp";

interface HelpContextValue {
  isOpen: boolean;
  tab: HelpTab;
  open: (tab: HelpTab) => void;
  close: () => void;
  /** Opens the tab, or closes the panel if that tab is already showing. */
  toggle: (tab: HelpTab) => void;
  /** The element focused before the panel opened, to restore focus to. */
  openerRef: React.RefObject<HTMLElement | null>;
}

const HelpContext = createContext<HelpContextValue | null>(null);

/** Shared state for the assistant and WhatsApp panel, its dock and bottom bar. */
export function HelpProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<HelpTab>("ask");
  const openerRef = useRef<HTMLElement | null>(null);

  const open = useCallback(
    (next: HelpTab) => {
      if (!isOpen && document.activeElement instanceof HTMLElement) {
        openerRef.current = document.activeElement;
      }
      setTab(next);
      setIsOpen(true);
    },
    [isOpen],
  );

  const close = useCallback(() => setIsOpen(false), []);

  const toggle = useCallback(
    (next: HelpTab) => {
      if (isOpen && tab === next) close();
      else open(next);
    },
    [isOpen, tab, open, close],
  );

  const value = useMemo(
    () => ({ isOpen, tab, open, close, toggle, openerRef }),
    [isOpen, tab, open, close, toggle],
  );

  return <HelpContext.Provider value={value}>{children}</HelpContext.Provider>;
}

export function useHelp(): HelpContextValue {
  const context = useContext(HelpContext);
  if (!context) throw new Error("useHelp must be used inside <HelpProvider>");
  return context;
}
