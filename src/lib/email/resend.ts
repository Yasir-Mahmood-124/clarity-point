import "server-only";

/**
 * Sends email through the Resend REST API (https://resend.com/docs/api-reference/emails/send-email),
 * trying each API key in turn. A key whose account is over its rate limit or
 * quota, is invalid or restricted, or whose request fails at Resend's end,
 * hands over to the next key. A malformed message (400 / 422) is not retried:
 * every account would reject it the same way.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const ATTEMPT_TIMEOUT_MS = 10_000;

export interface EmailMessage {
  from: string;
  to: readonly string[];
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  /** Lets Resend drop a duplicate if the same message is sent twice. */
  idempotencyKey?: string;
}

export type SendResult =
  | { ok: true; id: string; keyIndex: number }
  | { ok: false; reason: "no-keys" | "rejected" | "exhausted" };

interface ResendErrorBody {
  name?: string;
  message?: string;
}

/** Statuses where another account may still succeed. */
const tryNextKey = (status: number) => status === 401 || status === 403 || status === 429 || status >= 500;

export async function sendWithResend(message: EmailMessage, apiKeys: readonly string[]): Promise<SendResult> {
  if (apiKeys.length === 0) return { ok: false, reason: "no-keys" };

  const body = JSON.stringify({
    from: message.from,
    to: message.to,
    subject: message.subject,
    text: message.text,
    html: message.html,
    ...(message.replyTo ? { reply_to: message.replyTo } : {}),
  });

  for (const [index, apiKey] of apiKeys.entries()) {
    // Keys are numbered from 1 in logs; the key itself is never logged
    const label = `Resend key ${index + 1} of ${apiKeys.length}`;
    let response: Response;
    try {
      response = await fetch(RESEND_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          ...(message.idempotencyKey ? { "Idempotency-Key": message.idempotencyKey } : {}),
        },
        body,
        signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
        cache: "no-store",
      });
    } catch (error) {
      const reason = error instanceof Error ? error.name : "unknown error";
      console.warn(`${label}: request failed (${reason}); trying the next key.`);
      continue;
    }

    if (response.ok) {
      const data = (await response.json().catch(() => null)) as { id?: string } | null;
      return { ok: true, id: data?.id ?? "", keyIndex: index };
    }

    const error = (await response.json().catch(() => null)) as ResendErrorBody | null;
    const detail = `${response.status}${error?.name ? ` ${error.name}` : ""}`;
    if (!tryNextKey(response.status)) {
      console.error(`${label}: message rejected (${detail}): ${error?.message ?? "no details"}`);
      return { ok: false, reason: "rejected" };
    }
    console.warn(`${label}: not accepted (${detail}); trying the next key.`);
  }

  console.error("Email not sent: every Resend key failed.");
  return { ok: false, reason: "exhausted" };
}
