import type { AskErrorBody, AssistantReply } from "./types";

export const ASK_ENDPOINT = "/api/ask";

/** The question could not be answered because of the network or the server. */
export class AssistantUnavailableError extends Error {
  constructor(message = "The assistant is not available") {
    super(message);
    this.name = "AssistantUnavailableError";
  }
}

/** The server refused the question because it contains personal details. */
export class SensitiveQuestionError extends Error {
  constructor() {
    super("The question contains personal details");
    this.name = "SensitiveQuestionError";
  }
}

export async function askAssistant(question: string, signal?: AbortSignal): Promise<AssistantReply> {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new AssistantUnavailableError("Offline");
  }

  let response: Response;
  try {
    response = await fetch(ASK_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    throw new AssistantUnavailableError();
  }

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as AskErrorBody | null;
    if (body?.error === "sensitive") throw new SensitiveQuestionError();
    throw new AssistantUnavailableError(`HTTP ${response.status}`);
  }
  return (await response.json()) as AssistantReply;
}
