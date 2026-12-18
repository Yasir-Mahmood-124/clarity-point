import { CONTACT_ENDPOINT, HONEYPOT_FIELD, type EnquiryResult } from "./result";
import type { EnquiryValues } from "./schema";

const isResult = (value: unknown): value is EnquiryResult =>
  typeof value === "object" &&
  value !== null &&
  "status" in value &&
  (value.status === "sent" || value.status === "failed" || (value.status === "invalid" && "errors" in value));

/**
 * Posts an enquiry to the contact API. Never throws: a network error or an
 * unexpected answer becomes "failed", so the visitor is offered WhatsApp.
 */
export async function sendEnquiry(values: EnquiryValues, honeypot = ""): Promise<EnquiryResult> {
  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, [HONEYPOT_FIELD]: honeypot }),
    });
    const body: unknown = await response.json().catch(() => null);
    return isResult(body) ? body : { status: "failed" };
  } catch {
    return { status: "failed" };
  }
}
