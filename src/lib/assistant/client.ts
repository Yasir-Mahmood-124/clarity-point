import { ASK_ENDPOINT, type AskErrorBody, type AssistantReply, type ChatTurn } from "./types";

export { ASK_ENDPOINT };

/** The question could not be answered because of the network or the server. */
export class AssistantUnavailableError extends Error {
  constructor(message = "The assistant is not available") {
    super(message);
    this.name = "AssistantUnavailableError";
  }
}

/** The visitor has asked many questions in a short time. */
export class AssistantLimitedError extends Error {
  constructor() {
    super("Too many questions");
    this.name = "AssistantLimitedError";
  }
}

/** The server refused the question because it contains personal details. */
export class SensitiveQuestionError extends Error {
  constructor() {
    super("The question contains personal details");
    this.name = "SensitiveQuestionError";
  }
}

function isReply(value: unknown): value is AssistantReply {
  if (typeof value !== "object" || value === null) return false;
  const reply = value as { kind?: unknown; text?: unknown };
  return (reply.kind === "answer" || reply.kind === "handover") && typeof reply.text === "string";
}

export async function askAssistant(
  question: string,
  history: readonly ChatTurn[],
  signal?: AbortSignal,
): Promise<AssistantReply> {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new AssistantUnavailableError("Offline");
  }

  let response: Response;
  try {
    response = await fetch(ASK_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, history }),
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    throw new AssistantUnavailableError();
  }

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as AskErrorBody | null;
    if (body?.error === "sensitive") throw new SensitiveQuestionError();
    if (body?.error === "limited") throw new AssistantLimitedError();
    throw new AssistantUnavailableError(`HTTP ${response.status}`);
  }
  const reply: unknown = await response.json().catch(() => null);
  if (!isReply(reply)) throw new AssistantUnavailableError("Unexpected reply");
  return reply;
}
