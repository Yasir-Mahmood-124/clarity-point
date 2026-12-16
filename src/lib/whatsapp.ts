import { siteConfig } from "@/config/site";

const BLANK = "___";

/** The first message we suggest, with blanks the visitor fills in WhatsApp. */
export function whatsappMessage(task: string, deadline: string): string {
  return `Hello Clarity Point, I need help with UAE paperwork. The task is: ${task.trim() || BLANK} and the deadline is: ${deadline.trim() || BLANK}`;
}

/** A wa.me link that opens a chat with the Dubai team, optionally prefilled. */
export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsapp.number}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
