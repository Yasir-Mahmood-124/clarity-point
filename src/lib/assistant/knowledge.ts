import "server-only";

import { routes } from "@/config/routes";
import { aboutContent } from "@/content/about";
import { categoryHref, serviceCategories } from "@/content/catalogue";
import { generalFaqs } from "@/content/faqs";
import { partnerNames, partnersContent } from "@/content/partners";
import { getService, services } from "@/content/services";

import type { AssistantReply } from "./types";

/**
 * Answers questions from the website's own content: the home page FAQs, the
 * service summaries, the full service list and the About page profile. It never invents an answer; anything it cannot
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
const ABOUT_SOURCE = { label: "About Clarity Point", href: routes.about };

const entries: Entry[] = [
  ...generalFaqs.map((faq) => ({
    question: faq.question,
    keywords: faq.keywords,
    reply: {
      kind: "answer" as const,
      text: faq.answer,
      source: FAQ_SOURCE,
      offersQuote: faq.offersQuote,
    },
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
  ...serviceCategories.map((category) => ({
    keywords: category.assistantKeywords,
    reply: {
      kind: "answer" as const,
      text: `${category.name}: ${category.items.join("; ")}.`,
      source: category.page
        ? {
            label: getService(category.page).card.linkLabel,
            href: getService(category.page).href,
          }
        : { label: category.name, href: categoryHref(category) },
      offersQuote: true,
    },
  })),
  {
    keywords: [
      "partner",
      "partners",
      "partnership",
      "partnerships",
      "free zones",
      "authorities",
      ...partnerNames.map((name) => name.toLowerCase()),
    ],
    reply: {
      kind: "answer",
      text: `${partnersContent.lead} ${partnerNames.join(", ")}, ${partnersContent.more}.`,
      source: ABOUT_SOURCE,
      offersQuote: false,
    },
  },
  {
    keywords: [
      "founder",
      "owner",
      "director",
      "hamza",
      "akram",
      "who runs",
      "who owns",
    ],
    reply: {
      kind: "answer",
      text: `${aboutContent.team.founder.name} (${aboutContent.team.founder.role}). ${aboutContent.team.founder.text}`,
      source: ABOUT_SOURCE,
      offersQuote: false,
    },
  },
  {
    keywords: [
      "mission",
      "experience",
      "years",
      "who are you",
      "company overview",
    ],
    reply: {
      kind: "answer",
      text: aboutContent.overview.text,
      source: ABOUT_SOURCE,
      offersQuote: false,
    },
  },
];

export const HANDOVER_REPLY: AssistantReply = {
  kind: "handover",
  text: "I do not have an answer to that on this website. A person in our Dubai team can help.",
};

const normalise = (text: string) =>
  ` ${text.toLowerCase().replace(/[^a-z0-9 ]/g, " ")} `;

export function answerFromWebsite(question: string): AssistantReply {
  const exact = question.trim().toLowerCase();
  const words = normalise(question);
  let best: Entry | null = null;
  let bestScore = 0;

  for (const entry of entries) {
    if (entry.question && entry.question.toLowerCase() === exact)
      return entry.reply;
    const score = entry.keywords.reduce(
      (total, keyword) => total + (words.includes(` ${keyword}`) ? 1 : 0),
      0,
    );
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return best ? best.reply : HANDOVER_REPLY;
}
