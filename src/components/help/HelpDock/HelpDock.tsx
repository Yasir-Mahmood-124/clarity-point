"use client";

import { usePathname } from "next/navigation";

import { AssistantIcon, ChatIcon, CloseIcon } from "@/components/ui/icons";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePageScrollState } from "@/hooks/usePageScrollState";
import { media } from "@/lib/breakpoints";
import { cx } from "@/lib/cx";

import { useHelp, type HelpTab } from "../HelpProvider";
import styles from "./HelpDock.module.css";

const items: Array<{ tab: HelpTab; label: string; name: string; icon: React.ReactNode; className?: string }> = [
  { tab: "ask", label: "Ask the AI assistant", name: "AI assistant", icon: <AssistantIcon size={27} /> },
  {
    tab: "whatsapp",
    label: "Chat on WhatsApp",
    name: "WhatsApp",
    icon: <ChatIcon size={24} />,
    className: styles.whatsapp,
  },
];

/** Desktop entry points for the assistant and WhatsApp. */
export function HelpDock() {
  const { isOpen, tab, toggle } = useHelp();
  const { nearEdge } = usePageScrollState(usePathname());
  const showLabels = useMediaQuery(media.dockLabels) && nearEdge && !isOpen;

  return (
    <div className={cx(styles.dock, showLabels && styles.named)} role="group" aria-label="Get help">
      {items.map((item) => (
        <button
          key={item.tab}
          type="button"
          className={cx(styles.button, item.className)}
          aria-haspopup="dialog"
          aria-expanded={isOpen && tab === item.tab}
          aria-label={item.label}
          onClick={() => toggle(item.tab)}
        >
          <span className={styles.icon}>{item.icon}</span>
          <CloseIcon className={styles.closeIcon} />
          <em className={styles.label}>{item.name}</em>
        </button>
      ))}
    </div>
  );
}
