import "server-only";

/**
 * Chat completions through Groq's OpenAI-compatible API
 * (https://console.groq.com/docs/api-reference), with fallbacks: each API
 * key is tried with each model in turn. Groq's limits apply per organisation
 * and per model, so a second model on the same key often still has room,
 * and a key from another organisation has its own limits.
 */

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const ATTEMPT_TIMEOUT_MS = 15_000;
/** Stop trying after this long overall, so the visitor is not left waiting. */
const TOTAL_BUDGET_MS = 30_000;

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface CompletionOptions {
  maxTokens: number;
  temperature: number;
  /** Ask for a JSON object; the caller still validates it. */
  json?: boolean;
}

/** Returns the parsed result, or null to try the next model or key. */
export type ResponseReader<T> = (content: string) => T | null;

export type CompletionResult<T> = { ok: true; value: T; model: string; keyIndex: number } | { ok: false };

/** gpt-oss models think before answering; little thinking is needed here. */
const reasoningOptions = (model: string) => (model.startsWith("openai/gpt-oss") ? { reasoning_effort: "low" } : {});

export async function completeWithGroq<T>(
  messages: readonly ChatMessage[],
  options: CompletionOptions,
  read: ResponseReader<T>,
  config: { apiKeys: readonly string[]; models: readonly string[] },
): Promise<CompletionResult<T>> {
  const started = Date.now();

  for (const [keyIndex, apiKey] of config.apiKeys.entries()) {
    for (const model of config.models) {
      if (Date.now() - started > TOTAL_BUDGET_MS) {
        console.error("Assistant: out of time before every Groq key and model was tried.");
        return { ok: false };
      }
      // Keys are numbered from 1 in logs; the key itself is never logged
      const label = `Groq key ${keyIndex + 1} of ${config.apiKeys.length}, ${model}`;

      let response: Response;
      try {
        response = await fetch(GROQ_ENDPOINT, {
          method: "POST",
          headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            model,
            messages,
            temperature: options.temperature,
            max_completion_tokens: options.maxTokens,
            ...(options.json ? { response_format: { type: "json_object" } } : {}),
            ...reasoningOptions(model),
          }),
          signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
          cache: "no-store",
        });
      } catch (error) {
        console.warn(`${label}: request failed (${error instanceof Error ? error.name : "unknown error"}).`);
        continue;
      }

      if (response.status === 401 || response.status === 403) {
        console.warn(`${label}: key refused (${response.status}); trying the next key.`);
        break; // the other models would refuse this key too
      }
      if (!response.ok) {
        // 429 limit reached, 404/400 model retired or JSON not produced, 498/5xx capacity or errors
        const error = (await response.json().catch(() => null)) as { error?: { code?: string; type?: string } } | null;
        console.warn(`${label}: not answered (${response.status} ${error?.error?.code ?? error?.error?.type ?? ""}).`);
        continue;
      }

      const data = (await response.json().catch(() => null)) as {
        choices?: Array<{ message?: { content?: string | null } }>;
      } | null;
      const content = data?.choices?.[0]?.message?.content;
      const value = content ? read(content) : null;
      if (value !== null) return { ok: true, value, model, keyIndex };
      console.warn(`${label}: answer was not in the expected shape.`);
    }
  }

  console.error("Assistant: no Groq key and model produced an answer.");
  return { ok: false };
}
