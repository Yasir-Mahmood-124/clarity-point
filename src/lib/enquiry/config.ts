import "server-only";

import { numberedEnv } from "@/lib/env";

/**
 * Where enquiries are sent, read from the environment on each request so a
 * redeploy is not needed to rotate keys. See .env.example.
 */

// TODO(launch): set ENQUIRY_TO_EMAIL to the client's inbox (contact@claritypoint.ae).
// Testing inbox until then, at the developer's request.
const DEFAULT_TO = "yasir.mahmood.3795@gmail.com";

// TODO(launch): verify claritypoint.ae in Resend and send from an address on it,
// e.g. "Clarity Point Website <enquiries@claritypoint.ae>". Resend's shared
// test sender only delivers to the email address of the Resend account owner.
const DEFAULT_FROM = "Clarity Point Website <onboarding@resend.dev>";

const list = (value: string | undefined) =>
  (value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

/** RESEND_API_KEY is tried first, then RESEND_API_KEY_2, RESEND_API_KEY_3 ... */
export function resendApiKeys(): string[] {
  return numberedEnv("RESEND_API_KEY");
}

export function enquiryRecipients(): string[] {
  const configured = list(process.env.ENQUIRY_TO_EMAIL);
  return configured.length > 0 ? configured : [DEFAULT_TO];
}

export function enquirySender(): string {
  return process.env.ENQUIRY_FROM_EMAIL?.trim() || DEFAULT_FROM;
}
