"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { AssistantIcon, ChatIcon } from "@/components/ui/icons";
import { primaryCtas } from "@/content/common";
import { usePageScrollState } from "@/hooks/usePageScrollState";
import { cx } from "@/lib/cx";

import { useHelp } from "../HelpProvider";
import styles from "./MobileBar.module.css";

/**
 * Bottom bar on tablets and phones. It appears once the page's own hero
 * buttons have scrolled away, so the actions are never shown twice.
 */
export function MobileBar() {
  const { open } = useHelp();
  const { barVisible } = usePageScrollState(usePathname());

  return (
    <div className={cx(styles.bar, !barVisible && styles.hidden)}>
      <Link href={primaryCtas.quote.href} className={styles.quote}>
        {primaryCtas.quote.label}
      </Link>
      <button
        type="button"
        className={styles.action}
        aria-label="Ask the AI assistant"
        aria-haspopup="dialog"
        onClick={() => open("ask")}
      >
        <AssistantIcon size={25} />
        Ask AI
      </button>
      <button
        type="button"
        className={cx(styles.action, styles.whatsapp)}
        aria-label="Chat on WhatsApp"
        aria-haspopup="dialog"
        onClick={() => open("whatsapp")}
      >
        <ChatIcon size={24} />
        WhatsApp
      </button>
    </div>
  );
}
