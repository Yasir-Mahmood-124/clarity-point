"use client";

import { buttonClassName, type ButtonVariant } from "@/components/ui/Button/Button";

import { useHelp } from "./HelpProvider";

interface WhatsAppButtonProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

/** A button styled like the others that opens the WhatsApp side of the help panel. */
export function WhatsAppButton({ variant = "primary", className, children }: WhatsAppButtonProps) {
  const { open } = useHelp();
  return (
    <button
      type="button"
      className={buttonClassName({ variant }, className)}
      aria-haspopup="dialog"
      onClick={() => open("whatsapp")}
    >
      {children}
    </button>
  );
}
