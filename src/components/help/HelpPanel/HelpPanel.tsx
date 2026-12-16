"use client";

import Image from "next/image";
import { useRef } from "react";

import { AssistantIcon, ChatIcon, CloseIcon } from "@/components/ui/icons";
import { brandImages } from "@/content/images";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useOfficeStatus } from "@/hooks/useOfficeStatus";
import { media } from "@/lib/breakpoints";
import { cx } from "@/lib/cx";

import { AskChat } from "../AskChat/AskChat";
import { useHelp } from "../HelpProvider";
import { WhatsAppComposer } from "../WhatsAppComposer/WhatsAppComposer";
import styles from "./HelpPanel.module.css";
import { usePanelFocus } from "./usePanelFocus";

/**
 * The help panel: an AI assistant that answers from this website, and a
 * WhatsApp hand-over to the Dubai team. It stays mounted while closed so a
 * conversation survives closing and reopening the panel.
 */
export function HelpPanel() {
  const { isOpen, tab, open, close, openerRef } = useHelp();
  const isNarrow = useMediaQuery(media.narrow);
  const status = useOfficeStatus();
  const panelRef = useRef<HTMLDivElement>(null);
  const askInputRef = useRef<HTMLTextAreaElement>(null);
  const { onKeyDown } = usePanelFocus({ isOpen, tab, isNarrow, panelRef, askInputRef, openerRef, close });

  const isAsk = tab === "ask";

  // Following a link on a small screen leaves the sheet: close it, without
  // pulling focus back to the button that opened it.
  const onFollowLink = () => {
    if (!isNarrow) return;
    openerRef.current = null;
    close();
  };

  return (
    <>
      <div className={cx(styles.scrim, isOpen && styles.scrimOpen)} onClick={close} aria-hidden="true" />
      <div
        ref={panelRef}
        className={cx(styles.panel, isOpen && styles.open)}
        role="dialog"
        aria-modal={isNarrow}
        aria-label="Help from Clarity Point"
        inert={!isOpen}
        onKeyDown={onKeyDown}
      >
        <div className={styles.head}>
          <div className={styles.who}>
            <span className={styles.avatar}>
              {isAsk ? (
                <AssistantIcon size={29} />
              ) : (
                <Image className={styles.avatarMark} src={brandImages.mark.src} alt="" sizes="26px" />
              )}
            </span>
            <div className={styles.whoText}>
              <b className={styles.title}>{isAsk ? "Clarity Point AI" : "Message our Dubai team"}</b>
              <span className={styles.subtitle}>
                {isAsk ? (
                  "AI assistant, not a person"
                ) : (
                  <>
                    <i className={cx(styles.hours, status?.open && styles.hoursOpen)} aria-hidden="true" />
                    {status?.text}
                  </>
                )}
              </span>
            </div>
            <button type="button" className={styles.close} aria-label="Close" onClick={close}>
              <CloseIcon />
            </button>
          </div>
          <div className={styles.tabs} role="group" aria-label="Choose how to get help">
            <button type="button" className={styles.tab} aria-pressed={isAsk} onClick={() => open("ask")}>
              <AssistantIcon size={21} />
              AI assistant
            </button>
            <button type="button" className={styles.tab} aria-pressed={!isAsk} onClick={() => open("whatsapp")}>
              <ChatIcon size={19} className={styles.whatsappIcon} />
              WhatsApp
            </button>
          </div>
        </div>

        <div className={styles.channel} hidden={!isAsk}>
          <AskChat inputRef={askInputRef} onOpenWhatsApp={() => open("whatsapp")} onFollowLink={onFollowLink} />
        </div>
        <div className={styles.channel} hidden={isAsk}>
          <WhatsAppComposer />
        </div>
      </div>
    </>
  );
}
