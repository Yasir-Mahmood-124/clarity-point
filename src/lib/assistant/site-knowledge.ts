import "server-only";

import { mainNav, routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { aboutContent } from "@/content/about";
import { categoryEnquiryHref, categoryHref, serviceCategories } from "@/content/catalogue";
import { primaryCtas } from "@/content/common";
import { generalFaqs } from "@/content/faqs";
import { howContent } from "@/content/how";
import { disclaimer, privacyPolicy, PRIVACY_EMAIL_TOKEN, termsOfService, type LegalPage } from "@/content/legal";
import { partnerNames, partnersContent } from "@/content/partners";
import { services, type Service } from "@/content/services";

/**
 * Everything the assistant may say about Clarity Point, built from the same
 * content files the pages render. Editing the website's content therefore
 * updates the assistant too; nothing here is written separately.
 *
 * The text is split into sections. A short core section goes with every
 * question; only the sections most related to the question are added, which
 * keeps each request small (Groq's free tier allows a few thousand tokens a
 * minute). Each section is also a source the assistant may link to.
 */

export interface KnowledgeSection {
  /** Also the source id the model cites. */
  id: string;
  /** Link shown under an answer that used this section. */
  source: { label: string; href: string };
  /** Extra words that signal this section is relevant. */
  keywords: readonly string[];
  text: string;
}

const bullets = (items: readonly string[]) => items.map((item) => `- ${item}`).join("\n");
const legalText = (page: LegalPage) =>
  page.sections
    .map((section) =>
      [section.title, ...section.paragraphs.map((p) => p.replaceAll(PRIVACY_EMAIL_TOKEN, siteConfig.contact.privacyEmail.display))]
        .filter(Boolean)
        .join(": "),
    )
    .join("\n");

const { contact, office, hours, licence } = siteConfig;
const { founder } = aboutContent.team;

/** Sent with every question: who the company is, how to reach it, what it offers. */
const core = `Company: ${siteConfig.legalName} (Arabic: ${siteConfig.legalNameArabic}), trading as ${siteConfig.name}. ${siteConfig.description}
Tagline: ${siteConfig.tagline}. Experience: ${siteConfig.yearsOfExperience} years. Director and Owner: ${founder.name}.
Office: ${office.area} (the website gives the area only, no street address or map). Hours: ${hours.label}.
Phone: ${contact.phone.display}. WhatsApp: ${contact.whatsapp.display}. Email: ${contact.email.display}. Enquiry form: ${routes.contact}.
Licensed in Dubai: Trade Licence ${licence.tradeLicence}, DUL ${licence.dul}.
How to start: request a written quote (${primaryCtas.quote.href}) or a private consultation (${primaryCtas.consult.href}), or message on WhatsApp. Do not send passports, ID numbers, documents or passwords in a first message.
Services with their own page: ${services.map((s) => `${s.name} (${s.href}): ${s.card.question} ${s.card.answer}`).join(" ")}
All service categories (${routes.services}): ${serviceCategories.map((c) => c.name).join("; ")}.
How it works: ${howContent.hero.lead}
What Clarity Point does not do: ${aboutContent.scope.weDoNot.items.join("; ")}. ${disclaimer.sections[0]?.paragraphs[0] ?? ""}
Website pages: ${mainNav.map((item) => `${item.label} ${item.href}`).join(", ")}, Privacy ${routes.privacy}, Terms ${routes.terms}, Disclaimer ${routes.disclaimer}.`;

function serviceSection(service: Service): KnowledgeSection {
  const { page } = service;
  const docs =
    page.docs.kind === "checklist"
      ? `${page.docs.title}:\n${bullets(page.docs.items)}${page.docs.note ? `\n${page.docs.note}` : ""}`
      : `${page.docs.title}: ${page.docs.body} (${page.docs.startLabel} to ${page.docs.endLabel}; source: ${page.docs.source.label})`;
  return {
    id: `service-${service.id}`,
    source: { label: service.card.linkLabel, href: service.href },
    keywords: service.assistantKeywords,
    text: `${service.name} (${service.href})
${page.lead}
Who it is for:\n${bullets(page.whoFor)}
What we do:\n${bullets(page.whatWeDo)}
You decide: ${page.youDecide}
${docs}
FAQs:\n${page.faqs.map((faq) => `Q: ${faq.question} A: ${faq.answer}`).join("\n")}`,
  };
}

export const knowledgeSections: readonly KnowledgeSection[] = [
  {
    id: "about",
    source: { label: "About Clarity Point", href: routes.about },
    keywords: ["about", "company", "who are you", "mission", "history", "why choose", "experience", "values", "story"],
    text: `${aboutContent.overview.title}: ${aboutContent.overview.text}
${aboutContent.overview.clientele.title}: ${aboutContent.overview.clientele.text}
${aboutContent.mission.title}: ${aboutContent.mission.text} ${aboutContent.mission.aim}
${aboutContent.story.title}: ${aboutContent.story.text}
${aboutContent.reasons.title}:\n${bullets(aboutContent.reasons.items.map((r) => `${r.name}: ${r.text}`))}
${aboutContent.values.title}:\n${bullets(aboutContent.values.items.map((v) => `${v.name} ${v.text}`))}
${aboutContent.scope.weDo.title}: ${aboutContent.scope.weDo.items.join("; ")}.
${aboutContent.office.title}: ${aboutContent.office.text}`,
  },
  {
    id: "founder",
    source: { label: "About Clarity Point", href: `${routes.about}` },
    keywords: ["founder", "owner", "director", "hamza", "akram", "ceo", "who runs", "who owns", "team", "people"],
    text: `${founder.name}, ${founder.role}. ${founder.text}`,
  },
  ...services.map(serviceSection),
  ...serviceCategories.map((category) => {
    const pageService = category.page ? services.find((s) => s.id === category.page) : undefined;
    return {
      id: `category-${category.id}`,
      source: pageService
        ? { label: pageService.card.linkLabel, href: pageService.href }
        : { label: category.name, href: categoryHref(category) },
      keywords: [...category.assistantKeywords, ...category.name.toLowerCase().split(/\W+/)],
      text: `${category.name}:\n${bullets(category.items)}\n${
        pageService
          ? `Detailed page: ${pageService.href}.`
          : `No detailed page; ask for a written quote at ${categoryEnquiryHref(category)}.`
      }`,
    };
  }),
  {
    id: "how-it-works",
    source: { label: "How it works", href: routes.howItWorks },
    keywords: ["how", "process", "steps", "work", "quote", "update", "handover", "start", "price", "cost", "fee", "charges"],
    text: `${howContent.stages.map((stage) => `${stage.title}:\n${bullets(stage.points)}`).join("\n")}
${howContent.quote.title}:\n${bullets(howContent.quote.rows.map((row) => `${row.part}: ${row.meaning}`))}
${howContent.quote.note}
${howContent.example.label} - ${howContent.example.title}: ${howContent.example.paragraphs.join(" ")}`,
  },
  {
    id: "faqs",
    source: { label: "From our FAQs", href: routes.homeFaqs },
    keywords: generalFaqs.flatMap((faq) => faq.keywords),
    text: generalFaqs.map((faq) => `Q: ${faq.question} A: ${faq.answer}`).join("\n"),
  },
  {
    id: "partners",
    source: { label: "Our partners", href: routes.about },
    keywords: ["partner", "partners", "partnership", "free zone", "freezone", "authority", "authorities", ...partnerNames.map((n) => n.toLowerCase())],
    text: `${partnersContent.title}: ${partnersContent.lead} ${partnerNames.join(", ")}, ${partnersContent.more}.`,
  },
  {
    id: "privacy",
    source: { label: privacyPolicy.title, href: routes.privacy },
    keywords: ["privacy", "data", "personal", "information", "store", "cookies", "delete", "gdpr"],
    text: legalText(privacyPolicy),
  },
  {
    id: "terms",
    source: { label: termsOfService.title, href: routes.terms },
    keywords: ["terms", "refund", "cancel", "cancellation", "law", "governing", "responsibilities", "fees"],
    text: legalText(termsOfService),
  },
  {
    id: "disclaimer",
    source: { label: disclaimer.title, href: routes.disclaimer },
    keywords: ["disclaimer", "legal advice", "law firm", "government", "liability"],
    text: legalText(disclaimer),
  },
];

/** Sources the model may cite, by id. Anything else it names is ignored. */
export const knowledgeSources: ReadonlyMap<string, KnowledgeSection["source"]> = new Map([
  ["contact", { label: "Contact us", href: routes.contact }],
  ["services", { label: "All services", href: routes.allServices }],
  ...knowledgeSections.map((section) => [section.id, section.source] as const),
]);

const STOP_WORDS = new Set(
  "the and for are you your our can what how does with this that from have has was were will would about into who which when where why any all not but get got just need want please tell me us do i a an to of in on is it be my".split(
    " ",
  ),
);

const words = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));

/** Rough size check: about four characters per token in English. */
const MAX_CONTEXT_CHARS = 9_000;
const MAX_SECTIONS = 3;

/**
 * The core text plus the sections that best match the conversation so far:
 * keywords count most, then plain word overlap with the section text.
 */
export function knowledgeFor(conversation: string): { core: string; sections: KnowledgeSection[] } {
  const query = ` ${conversation.toLowerCase()} `;
  const terms = new Set(words(conversation));

  const ranked = knowledgeSections
    .map((section) => {
      const keywordHits = section.keywords.filter((keyword) => keyword && query.includes(keyword.toLowerCase())).length;
      const sectionWords = new Set(words(section.text));
      let overlap = 0;
      for (const term of terms) if (sectionWords.has(term)) overlap += 1;
      return { section, score: keywordHits * 3 + overlap };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  const picked: KnowledgeSection[] = [];
  let size = core.length;
  for (const { section } of ranked) {
    if (picked.length === MAX_SECTIONS) break;
    if (size + section.text.length > MAX_CONTEXT_CHARS) continue;
    picked.push(section);
    size += section.text.length;
  }
  return { core, sections: picked };
}
