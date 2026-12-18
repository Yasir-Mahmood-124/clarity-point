import "server-only";

import { numberedEnv } from "@/lib/env";

/**
 * Groq settings, read from the environment on each request. See .env.example.
 * Models: https://console.groq.com/docs/models (the Llama models were retired
 * for free and developer accounts in 2026; gpt-oss replaced them).
 */
const DEFAULT_MODEL = "openai/gpt-oss-120b";
const DEFAULT_FALLBACK_MODEL = "openai/gpt-oss-20b";

/** GROQ_API_KEY is tried first, then GROQ_API_KEY_2, GROQ_API_KEY_3 ... */
export function groqApiKeys(): string[] {
  return numberedEnv("GROQ_API_KEY");
}

/** The main model, then the fallback; GROQ_FALLBACK_MODEL=none turns the fallback off. */
export function groqModels(): string[] {
  const main = process.env.GROQ_MODEL?.trim() || DEFAULT_MODEL;
  const fallback = process.env.GROQ_FALLBACK_MODEL?.trim() || DEFAULT_FALLBACK_MODEL;
  return fallback.toLowerCase() === "none" || fallback === main ? [main] : [main, fallback];
}
