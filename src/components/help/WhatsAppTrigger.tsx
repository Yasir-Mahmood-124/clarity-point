"use client";

import type { AnchorHTMLAttributes } from "react";

import { whatsappUrl } from "@/lib/whatsapp";

import { useHelp } from "./HelpProvider";

type WhatsAppTriggerProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">;

/**
 * A real wa.me link, so it still works without JavaScript or when opened in a
 * new tab. A plain click opens the WhatsApp side of the help panel instead,
 * where the visitor can write a first message.
 */
export function WhatsAppTrigger({ children, ...props }: WhatsAppTriggerProps) {
  const { open } = useHelp();
  return (
    <a
      {...props}
      href={whatsappUrl()}
      aria-haspopup="dialog"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        open("whatsapp");
      }}
    >
      {children}
    </a>
  );
}
