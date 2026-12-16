import "server-only";

import { routes } from "@/config/routes";
import { generalFaqs } from "@/content/faqs";
import { services } from "@/content/services";

import type { AssistantReply } from "./types";

/**
 * Answers questions from the website's own content: the home page FAQs and
 * the service summaries. It never invents an answer; anything it cannot
 * match is handed over to a person.
 *
 * To use a language model instead, replace answerFromWebsite() in the
 * /api/ask route; the UI only depends on the AssistantReply contract.
 */

interface Entry {
  question?: string;
  keywords: readonly string[];
  reply: Extract<AssistantReply, { kind: "answer" }>;
}

const FAQ_SOURCE = { label: "From our FAQs", href: routes.homeFaqs };

const entries: Entry[] = [
  ...generalFaqs.map((faq) => ({
    question: faq.question,
    keywords: faq.keywords,
    reply: { kind: "answer" as const, text: faq.answer, source: FAQ_SOURCE, offersQuote: faq.offersQuote },
  })),
  ...services.map((service) => ({
    keywords: service.assistantKeywords,
    reply: {
      kind: "answer" as const,
      text: service.card.answer,
      source: { label: service.card.linkLabel, href: service.href },
      offersQuote: true,
    },
  })),
];

export const HANDOVER_REPLY: AssistantReply = {
  kind: "handover",
  text: "I do not have an answer to that on this website. A person in our Dubai team can help.",
};

const normalise = (text: string) => ` ${text.toLowerCase().replace(/[^a-z0-9 ]/g, " ")} `;

export function answerFromWebsite(question: string): AssistantReply {
  const exact = question.trim().toLowerCase();
  const words = normalise(question);
  let best: Entry | null = null;
  let bestScore = 0;

  for (const entry of entries) {
    if (entry.question && entry.question.toLowerCase() === exact) return entry.reply;
    const score = entry.keywords.reduce((total, keyword) => total + (words.includes(` ${keyword}`) ? 1 : 0), 0);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return best ? best.reply : HANDOVER_REPLY;
}
