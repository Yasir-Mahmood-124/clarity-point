import { answerQuestion } from "@/lib/assistant/answer";
import {
  MAX_HISTORY_TEXT,
  MAX_HISTORY_TURNS,
  MAX_QUESTION_LENGTH,
  type AskErrorBody,
  type ChatTurn,
} from "@/lib/assistant/types";
import { looksSensitive } from "@/lib/privacy";
import { createRateLimiter } from "@/lib/rate-limit";
import { clientKey, isSameOrigin } from "@/lib/request";

/** A question plus a few earlier turns is a few kilobytes at most. */
const MAX_BODY_BYTES = 16 * 1024;

/**
 * Per visitor: enough for a real conversation, not enough to spend the
 * site's Groq allowance (limits are shared by every visitor).
 */
const allowRequest = createRateLimiter({ limit: 20, windowMs: 10 * 60 * 1000 });

const error = (code: AskErrorBody["error"], status: number) =>
  Response.json({ error: code } satisfies AskErrorBody, { status, headers: { "Cache-Control": "no-store" } });

/** Keeps only well-formed recent turns, trimmed, without personal details. */
function readHistory(value: unknown): ChatTurn[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (turn): turn is ChatTurn =>
        typeof turn === "object" &&
        turn !== null &&
        (turn.role === "visitor" || turn.role === "assistant") &&
        typeof turn.text === "string" &&
        turn.text.trim() !== "",
    )
    .slice(-MAX_HISTORY_TURNS)
    .map((turn) => ({ role: turn.role, text: turn.text.trim().slice(0, MAX_HISTORY_TEXT) }))
    .filter((turn) => !looksSensitive(turn.text));
}

/**
 * Answers a visitor's question about Clarity Point with a Groq model that
 * may use only the website's content, falling back to the next API key or
 * model when one fails and to the site's own FAQ matching when none works.
 * Questions are not stored or logged.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return error("invalid", 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return error("invalid", 415);
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return error("invalid", 413);
  if (!allowRequest(clientKey(request))) return error("limited", 429);

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return error("invalid", 413);
    body = JSON.parse(raw);
  } catch {
    return error("invalid", 400);
  }
  if (typeof body !== "object" || body === null) return error("invalid", 400);

  const { question: rawQuestion, history } = body as Record<string, unknown>;
  const question = typeof rawQuestion === "string" ? rawQuestion.trim() : "";
  if (!question || question.length > MAX_QUESTION_LENGTH) return error("invalid", 400);
  // The browser blocks these too; this is the server-side safety net.
  if (looksSensitive(question)) return error("sensitive", 422);

  const reply = await answerQuestion(question, readHistory(history));
  return Response.json(reply, { headers: { "Cache-Control": "no-store" } });
}
