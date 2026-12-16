"use server";

import { MAX_LENGTH, isMode, isService, validateEnquiry, type EnquiryErrors, type EnquiryValues } from "./schema";

export type EnquiryResult =
  | { status: "sent" }
  | { status: "invalid"; errors: EnquiryErrors }
  /** Not delivered: the visitor is asked to try again or use WhatsApp. */
  | { status: "failed" };

const clip = (value: unknown, max: number) => (typeof value === "string" ? value.slice(0, max) : "");

/** Rebuilds the values from untrusted input, keeping only known fields. */
function sanitise(input: unknown): EnquiryValues {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  return {
    mode: isMode(raw.mode) ? raw.mode : "quote",
    service: isService(raw.service) ? raw.service : "",
    about: clip(raw.about, MAX_LENGTH.about),
    name: clip(raw.name, MAX_LENGTH.name),
    email: clip(raw.email, MAX_LENGTH.email),
    phone: clip(raw.phone, MAX_LENGTH.phone),
    time: clip(raw.time, MAX_LENGTH.time),
    agree: raw.agree === true,
  };
}

/**
 * Validates an enquiry again on the server and forwards it to the team.
 *
 * TODO(launch): set ENQUIRY_WEBHOOK_URL to the endpoint that should receive
 * enquiries (CRM, form service, or an email relay). It receives a JSON POST
 * with the fields below. Until it is set, every enquiry reports "failed" so
 * the visitor is never told a message was received when it was not.
 */
export async function submitEnquiry(input: unknown): Promise<EnquiryResult> {
  const values = sanitise(input);
  const errors = validateEnquiry(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const endpoint = process.env.ENQUIRY_WEBHOOK_URL;
  if (!endpoint) {
    console.error("Enquiry not delivered: ENQUIRY_WEBHOOK_URL is not configured.");
    return { status: "failed" };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`Enquiry not delivered: webhook responded ${response.status}.`);
      return { status: "failed" };
    }
    return { status: "sent" };
  } catch (error) {
    console.error("Enquiry not delivered:", error);
    return { status: "failed" };
  }
}
