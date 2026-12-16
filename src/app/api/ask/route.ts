import { answerFromWebsite } from "@/lib/assistant/knowledge";
import { MAX_QUESTION_LENGTH, type AskErrorBody, type AssistantReply } from "@/lib/assistant/types";
import { looksSensitive } from "@/lib/privacy";

const error = (code: AskErrorBody["error"], status: number) =>
  Response.json({ error: code } satisfies AskErrorBody, { status });

/**
 * Answers a visitor's question from the website's own content.
 * Questions are not stored or logged.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return error("invalid", 400);
  }

  const question =
    typeof body === "object" && body !== null && "question" in body && typeof body.question === "string"
      ? body.question.trim()
      : "";

  if (!question || question.length > MAX_QUESTION_LENGTH) return error("invalid", 400);
  // The browser blocks these too; this is the server-side safety net.
  if (looksSensitive(question)) return error("sensitive", 422);

  const reply: AssistantReply = answerFromWebsite(question);
  return Response.json(reply, { headers: { "Cache-Control": "no-store" } });
}
