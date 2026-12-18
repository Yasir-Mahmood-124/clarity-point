import { sendWithResend } from "@/lib/email/resend";
import { enquiryRecipients, enquirySender, resendApiKeys } from "@/lib/enquiry/config";
import { enquiryEmail } from "@/lib/enquiry/email";
import { HONEYPOT_FIELD, type EnquiryResult } from "@/lib/enquiry/result";
import { sanitiseEnquiry } from "@/lib/enquiry/sanitise";
import { validateEnquiry } from "@/lib/enquiry/schema";
import { createRateLimiter } from "@/lib/rate-limit";
import { clientKey, isSameOrigin } from "@/lib/request";

/** A full enquiry is a few kilobytes; anything far bigger is not from the form. */
const MAX_BODY_BYTES = 16 * 1024;

/** Per visitor: five enquiries in ten minutes is plenty for a person. */
const allowRequest = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

const reply = (result: EnquiryResult, status: number) =>
  Response.json(result, { status, headers: { "Cache-Control": "no-store" } });

const failed = (status: number) => reply({ status: "failed" }, status);

/**
 * Receives an enquiry from the contact form, checks it again (the browser's
 * checks can be skipped), and emails it to the team through Resend, falling
 * back to the next API key when one cannot send. The visitor is told "sent"
 * only when Resend has accepted the email. Enquiry contents are not logged.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return failed(403);
  if (!request.headers.get("content-type")?.includes("application/json")) return failed(415);
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return failed(413);
  if (!allowRequest(clientKey(request))) return failed(429);

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return failed(413);
    body = JSON.parse(raw);
  } catch {
    return failed(400);
  }

  // A filled honeypot means a bot: answer as if sent, but send nothing
  const honeypot = typeof body === "object" && body !== null ? (body as Record<string, unknown>)[HONEYPOT_FIELD] : "";
  if (typeof honeypot === "string" && honeypot.trim() !== "") return reply({ status: "sent" }, 200);

  const values = sanitiseEnquiry(body);
  const errors = validateEnquiry(values);
  if (Object.keys(errors).length > 0) return reply({ status: "invalid", errors }, 422);

  const keys = resendApiKeys();
  if (keys.length === 0) {
    console.error("Enquiry not delivered: no Resend API key is configured (RESEND_API_KEY).");
    return failed(503);
  }

  const { subject, text, html } = enquiryEmail(values, new Date());
  const result = await sendWithResend(
    {
      from: enquirySender(),
      to: enquiryRecipients(),
      replyTo: values.email,
      subject,
      text,
      html,
      idempotencyKey: crypto.randomUUID(),
    },
    keys,
  );

  return result.ok ? reply({ status: "sent" }, 200) : failed(502);
}
