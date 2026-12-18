import "server-only";

import { groqApiKeys, groqModels } from "./config";
import { completeWithGroq, type ChatMessage } from "./groq";
import { answerFromWebsite } from "./knowledge";
import { systemPrompt } from "./prompt";
import { knowledgeFor, knowledgeSources } from "./site-knowledge";
import type { AssistantReply, ChatTurn } from "./types";

/** Room for a short answer plus the model's brief reasoning. */
const MAX_COMPLETION_TOKENS = 900;
const TEMPERATURE = 0.2;
const MAX_ANSWER_CHARS = 1_500;

/** Reads the model's JSON reply; null means "try the next model or key". */
function readReply(content: string): AssistantReply | null {
  let data: unknown;
  try {
    // Some models wrap JSON in a code fence despite JSON mode
    data = JSON.parse(content.replace(/^\s*```(?:json)?\s*|\s*```\s*$/g, ""));
  } catch {
    return null;
  }
  if (typeof data !== "object" || data === null) return null;
  const { answer, source, offer_quote: offerQuote, handover } = data as Record<string, unknown>;
  if (typeof answer !== "string" || !answer.trim()) return null;

  const text = answer.trim().slice(0, MAX_ANSWER_CHARS);
  if (handover === true) return { kind: "handover", text };

  // Only sources from the website's own list become links
  const link = typeof source === "string" ? knowledgeSources.get(source) : undefined;
  return { kind: "answer", text, ...(link ? { source: link } : {}), offersQuote: offerQuote === true };
}

/**
 * Answers a visitor's question with a Groq model, grounded in the website's
 * content. If no key is set, or every key and model fails, it falls back to
 * matching the question against the site's own FAQs and service summaries,
 * so the visitor still gets a truthful answer or a hand-over to the team.
 */
export async function answerQuestion(question: string, history: readonly ChatTurn[]): Promise<AssistantReply> {
  const apiKeys = groqApiKeys();
  if (apiKeys.length === 0) return answerFromWebsite(question);

  // Earlier visitor turns help pick the right sections for follow-up questions
  const conversation = [...history.filter((turn) => turn.role === "visitor").map((turn) => turn.text), question].join(" ");
  const { core, sections } = knowledgeFor(conversation);
  const sourceIds = ["contact", "services", ...sections.map((section) => section.id)];

  const messages: ChatMessage[] = [
    { role: "system", content: systemPrompt(core, sections, sourceIds) },
    ...history.map((turn): ChatMessage => ({ role: turn.role === "visitor" ? "user" : "assistant", content: turn.text })),
    { role: "user", content: question },
  ];

  const result = await completeWithGroq(
    messages,
    { maxTokens: MAX_COMPLETION_TOKENS, temperature: TEMPERATURE, json: true },
    readReply,
    { apiKeys, models: groqModels() },
  );
  return result.ok ? result.value : answerFromWebsite(question);
}

