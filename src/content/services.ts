import { contactHref, routes, type ServiceId } from "@/config/routes";
import type { PhotoKey } from "@/content/images";
import type { FaqItem } from "@/content/faqs";

export interface ImageRef {
  key: PhotoKey;
  /** CSS object-position, used to keep the subject in frame when cropped. */
  position?: string;
}

/** A call to action: either a link, or the action of opening the WhatsApp panel. */
export type CtaLink = { label: string; href: string } | { label: string; action: "whatsapp" };
export type LinkCta = Extract<CtaLink, { href: string }>;

interface ChecklistDocs {
  kind: "checklist";
  title: string;
  intro?: string;
  note?: string;
  items: string[];
}

interface TimelineDocs {
  kind: "timeline";
  title: string;
  startLabel: string;
  endLabel: string;
  body: string;
  source: { label: string; href: string };
}

export type ServiceDocs = ChecklistDocs | TimelineDocs;

export interface Service {
  id: ServiceId;
  name: string;
  /** Short label used in the enquiry form. */
  shortName: string;
  href: string;
  /** Home page card */
  card: {
    image: ImageRef;
    question: string;
    answer: string;
    linkLabel: string;
  };
  /** Services page card */
  overview: {
    image: ImageRef;
    bestFor: string;
    youReceive: string;
  };
  /** Small thumbnail used in "Other services" and the enquiry form */
  thumbnail: PhotoKey;
  page: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    lead: string;
    image: ImageRef;
    primaryCta: CtaLink;
    secondaryCta: CtaLink;
    whoFor: string[];
    whatWeDo: string[];
    youDecide: string;
    docs: ServiceDocs;
    faqTitle: string;
    faqs: FaqItem[];
  };
  /** Keywords the assistant uses to point people to this service. */
  assistantKeywords: string[];
}

const quoteCta = (service: ServiceId): CtaLink => ({
  label: "Get a written quote",
  href: contactHref("quote", service),
});

export const services: Service[] = [
  {
    id: "company",
    name: "Company Files & Renewals",
    shortName: "Company files",
    href: routes.company,
    card: {
      image: { key: "handWritingPaper", position: "50% 50%" },
      question: "Is a licence renewal due, or an application stuck?",
      answer: "We review your file, list what is missing and follow up.",
      linkLabel: "See company support",
    },
    overview: {
      image: { key: "calendarPages", position: "60% 60%" },
      bestFor: "Licence renewals and stuck applications",
      youReceive: "A written list of open items",
    },
    thumbnail: "handWritingPaper",
    page: {
      metaTitle: "Trade licence renewal and company file support in Dubai",
      metaDescription:
        "If your Dubai licence renewal is close or an application has stopped moving, we find out what is holding it up. You receive a written list of open items and can keep your existing provider.",
      title: "Trade licence renewal and company file support in Dubai",
      lead: "If your Dubai licence renewal is close or an application has stopped moving, we find out what is holding it up. You receive a written list of open items and can keep your existing provider.",
      image: { key: "calendarPages", position: "62% 50%" },
      primaryCta: { label: "Discuss my company file", href: contactHref("consult", "company") },
      secondaryCta: quoteCta("company"),
      whoFor: [
        "Owners abroad with a Dubai licence renewal coming up",
        "Companies with missing receipts or incomplete records",
        "Owners who are not getting clear updates on an application",
      ],
      whatWeDo: [
        "Review the company records you already have",
        "Identify missing receipts and documents",
        "Check the next step with your existing provider",
        "Start urgent renewals with whatever is blocking them",
        "Send you a written list of open items",
      ],
      youDecide:
        "You choose who submits applications, approve every cost and give any authorisation needed. The licensing authority decides whether to renew.",
      docs: {
        kind: "checklist",
        title: "Which documents are needed to renew a Dubai mainland trade licence?",
        intro: "A mainland renewal commonly needs:",
        note: "Free zones set their own requirements. We confirm the current list for your company before you send anything.",
        items: [
          "A copy of the current trade licence",
          "A valid Ejari certificate and registered tenancy contract",
          "Passport and Emirates ID copies for the partners and manager",
          "External approvals, if your activity is regulated",
        ],
      },
      faqTitle: "Company file FAQs",
      faqs: [
        {
          question: "Can I renew a Dubai trade licence from abroad?",
          answer:
            "Eligible mainland licences can be renewed online through the Invest in Dubai portal. You may still need to fix an expired Ejari, unpaid fines or missing approvals first.",
        },
        {
          question: "What can block a trade licence renewal?",
          answer: "Common causes are an expired Ejari, unpaid fines and pending external approvals.",
        },
        {
          question: "Can my current PRO keep handling the application?",
          answer: "Yes. We agree who may contact them, and your provider can continue to submit.",
        },
      ],
    },
    assistantKeywords: ["renew", "licence", "license", "company", "stuck", "ejari"],
  },
  {
    id: "property",
    name: "Property Paperwork",
    shortName: "Property",
    href: routes.property,
    card: {
      image: { key: "villaPoolPalm", position: "38% 50%" },
      question: "Have you received a handover notice or tenancy request?",
      answer: "We list the documents and check whether you need to attend.",
      linkLabel: "See property support",
    },
    overview: {
      image: { key: "villaGardenPool", position: "50% 55%" },
      bestFor: "Handover notices and tenancy requests",
      youReceive: "A document list and summary of replies",
    },
    thumbnail: "villaPoolPalm",
    page: {
      metaTitle: "Dubai property paperwork for overseas owners",
      metaDescription:
        "When a handover notice or tenancy request arrives and you are abroad, we help you understand what it asks for. We list the documents, confirm whether you need to attend and summarise the reply.",
      title: "Dubai property paperwork for overseas owners",
      lead: "When a handover notice or tenancy request arrives and you are abroad, we help you understand what it asks for. We list the documents, confirm whether you need to attend and summarise the reply.",
      image: { key: "villaGardenPool", position: "50% 60%" },
      primaryCta: { label: "Discuss my property paperwork", href: contactHref("consult", "property") },
      secondaryCta: quoteCta("property"),
      whoFor: [
        "Buyers who have received a property handover notice",
        "Landlords with a tenancy document request",
        "Owners who need a clear summary before they decide",
      ],
      whatWeDo: [
        "Read the notice and list every document it requests",
        "Ask the sender whether you must attend",
        "Follow up on open questions",
        "Send you a summary of the reply and what is still unanswered",
      ],
      youDecide:
        "You or your authorised representative make all decisions about inspection, signing and acceptance. We do not inspect property, manage tenants or give legal advice.",
      docs: {
        kind: "checklist",
        title: "Documents you may need",
        note: "The developer, landlord, tenant or authority confirms the final list.",
        items: [
          "The handover notice or tenancy request",
          "Proof of ownership or your purchase agreement",
          "Identification for the owner",
          "A power of attorney, if someone will act for you",
        ],
      },
      faqTitle: "Property paperwork FAQs",
      faqs: [
        {
          question: "Do I need to be in Dubai for a property handover?",
          answer:
            "Not always. Some developers let a properly authorised representative attend. We ask the sender to confirm the rule for your property.",
        },
        {
          question: "Can Clarity Point accept the property for me?",
          answer: "No. Acceptance stays with you or your authorised representative.",
        },
        {
          question: "Are you a property management company?",
          answer: "No. We handle the paperwork and follow-up only.",
        },
      ],
    },
    assistantKeywords: ["property", "handover", "tenancy", "landlord", "villa", "apartment"],
  },
  {
    id: "residency",
    name: "Residency Documents",
    shortName: "Residency",
    href: routes.residency,
    card: {
      image: { key: "womanSofaLaptop", position: "70% 50%" },
      question: "Are you applying or renewing from abroad?",
      answer: "We organise your papers and flag the steps that may need you in person.",
      linkLabel: "See residency support",
    },
    overview: {
      image: { key: "travellerBySea", position: "50% 70%" },
      bestFor: "Applications and renewals from abroad",
      youReceive: "A checklist of what is ready and what is missing",
    },
    thumbnail: "womanSofaLaptop",
    page: {
      metaTitle: "UAE residency document support from abroad",
      metaDescription:
        "We organise the paperwork for a UAE residence application or renewal while you are outside the country. Your checklist separates what you can prepare now from what the authority still needs to confirm.",
      title: "UAE residency document support from abroad",
      lead: "We organise the paperwork for a UAE residence application or renewal while you are outside the country. Your checklist separates what you can prepare now from what the authority still needs to confirm.",
      image: { key: "travellerBySea", position: "50% 60%" },
      primaryCta: { label: "Discuss my residency documents", href: contactHref("consult", "residency") },
      secondaryCta: quoteCta("residency"),
      whoFor: [
        "Residents with a renewal approaching while they travel",
        "Owners and families preparing a new application",
        "Anyone unsure which steps need them in the UAE",
      ],
      whatWeDo: [
        "Organise the documents you already have",
        "Flag missing or expired items",
        "Identify steps that may need you in person",
        "Give you a checklist and follow up on open points",
      ],
      youDecide:
        "You choose whether to apply and approve each cost. The UAE authority decides the application, and no company can guarantee approval.",
      docs: {
        kind: "timeline",
        title: "How long can a UAE resident stay outside the country?",
        startLabel: "Day you leave",
        endLabel: "180 days in a row",
        body: "As a general rule, a UAE residence visa is cancelled automatically after more than 180 days in a row outside the country. There are exceptions, including Golden Visa holders and some investors and students. Check your own case with ICP, or GDRFA for Dubai visas, before you travel.",
        source: {
          label: "UAE Government residence visa rules",
          href: "https://u.ae/en/information-and-services/visa-and-emirates-id/visa-information/general-provisions-for-the-residence-visa",
        },
      },
      faqTitle: "Residency FAQs",
      faqs: [
        {
          question: "Can the whole residency process be done from abroad?",
          answer: "Not always. Some steps may require you to be in the UAE. We identify these before you book travel.",
        },
        {
          question: "Can you guarantee my visa will be approved?",
          answer: "No. Only the relevant UAE authority can approve a residence application.",
        },
        {
          question: "What should I send first?",
          answer:
            "Send the type of application, your deadline and your current country. Do not send your passport or ID in the first message.",
        },
      ],
    },
    assistantKeywords: ["residency", "residence", "visa", "emirates", "golden"],
  },
  {
    id: "individual",
    name: "Individual Documents",
    shortName: "Individual documents",
    href: routes.individual,
    card: {
      image: { key: "notebookBesideLaptop", position: "45% 50%" },
      question: "Do you need typing, formatting or translation?",
      answer: "Send the details and get the cost in writing.",
      linkLabel: "See document support",
    },
    overview: {
      image: { key: "notesWhiteLaptop", position: "60% 60%" },
      bestFor: "Typing, formatting and translation",
      youReceive: "A written quote and the agreed finished document",
    },
    thumbnail: "notebookBesideLaptop",
    page: {
      metaTitle: "Document typing, formatting and translation coordination in Dubai",
      metaDescription:
        "Send us the language, page count and deadline. We confirm the output, any specialist needed and the cost in writing before you share your files.",
      title: "Document typing, formatting and translation coordination in Dubai",
      lead: "Send us the language, page count and deadline. We confirm the output, any specialist needed and the cost in writing before you share your files.",
      image: { key: "notesWhiteLaptop", position: "70% 60%" },
      primaryCta: { label: "Get a document quote", href: contactHref("quote", "individual") },
      secondaryCta: { label: "Chat on WhatsApp", action: "whatsapp" },
      whoFor: [
        "People who need a form or letter typed",
        "Anyone who needs a document formatted correctly",
        "People who need a document translated for use in the UAE",
      ],
      whatWeDo: [
        "Type and format documents",
        "Coordinate translation with a suitable specialist",
        "Confirm the output, deadline and cost in writing",
        "Agree a channel for sharing your files",
      ],
      youDecide:
        "You check names, dates and details before the document is final. The organisation receiving it decides whether it accepts the format.",
      docs: {
        kind: "checklist",
        title: "What we need for a quote",
        items: [
          "Type of document",
          "Original and required language",
          "Number of pages",
          "Deadline",
          "Where the document will be used",
        ],
      },
      faqTitle: "Individual document FAQs",
      faqs: [
        {
          question: "Do I need a legal translation?",
          answer:
            "Ask the organisation that will receive it. Some UAE authorities require a certified legal translator, and we will tell you in the quote if a specialist is needed.",
        },
        { question: "Do I need to book a call?", answer: "No. You can request a quote in writing." },
        {
          question: "When do I send my document?",
          answer: "After you agree to the quote, through the channel we confirm with you.",
        },
      ],
    },
    assistantKeywords: ["translate", "translation", "typing", "typed", "formatting", "format"],
  },
];

export function getService(id: ServiceId): Service {
  const service = services.find((item) => item.id === id);
  if (!service) throw new Error(`Unknown service: ${id}`);
  return service;
}

export function otherServices(id: ServiceId): Service[] {
  return services.filter((item) => item.id !== id);
}

/** Labels used by the WhatsApp message builder, in the design's order. */
export const whatsappServiceOptions = [...services.map((service) => service.name), "I am not sure yet"];
