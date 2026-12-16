export interface FaqItem {
  question: string;
  answer: string;
}

export interface GeneralFaq extends FaqItem {
  /** Keywords the assistant matches against a visitor's question. */
  keywords: string[];
  /** Whether the assistant offers a written quote alongside this answer. */
  offersQuote: boolean;
}

/** Home page FAQs. The assistant answers from this same list. */
export const generalFaqs: GeneralFaq[] = [
  {
    question: "What does a document clearing company in Dubai do?",
    answer:
      "A document clearing company prepares, coordinates and follows up on paperwork for authorities and other organisations. Clarity Point focuses on company files, property paperwork, residency documents and individual documents.",
    keywords: ["what do you do", "services", "service", "clearing"],
    offersQuote: false,
  },
  {
    question: "Can I handle UAE paperwork from outside the UAE?",
    answer:
      "Often, yes, but it depends on the task. Some steps can be coordinated from Dubai, while others need you in person or a formal authorisation. We check this before you agree to anything.",
    keywords: ["outside", "abroad", "remote", "overseas", "from london", "from pakistan", "from india", "from uk"],
    offersQuote: false,
  },
  {
    question: "How much does document clearing cost in Dubai?",
    answer:
      "It depends on the task, the number of documents and outside charges. Clarity Point sends an itemised written quote first, with our fee separate from third-party charges.",
    keywords: ["cost", "price", "fee", "how much", "charges", "expensive"],
    offersQuote: true,
  },
  {
    question: "Can the price change after I agree?",
    answer:
      "Only with your approval. If something changes, we send a revised total and wait for your agreement before doing extra work.",
    keywords: ["change", "extra", "increase", "revised"],
    offersQuote: false,
  },
  {
    question: "Do I have to leave my current provider?",
    answer: "No. Your authorised provider can keep submitting while we review the file and list open items.",
    keywords: ["provider", "pro ", "leave", "switch"],
    offersQuote: false,
  },
  {
    question: "Can my assistant contact you for me?",
    answer:
      "Yes, if you authorise them. We check who can give instructions, approve costs and receive records. An introduction alone does not give anyone access to your documents.",
    keywords: ["assistant", "behalf", "family office", "for me", "authorise"],
    offersQuote: false,
  },
  {
    question: "What should I send first?",
    answer:
      "Send the task, the deadline and how you prefer to be contacted. Leave out passports, ID numbers, documents and passwords. We agree on a safe way to share documents after that.",
    keywords: ["send first", "start", "what should i send", "first message", "begin"],
    offersQuote: false,
  },
  {
    question: "Can you guarantee an approval or a completion date?",
    answer:
      "No. The relevant authority controls its decisions and processing times. We keep you informed of progress and the next step.",
    keywords: ["guarantee", "how long", "completion", "approval", "approved", "when will"],
    offersQuote: false,
  },
];

/** Suggested first questions in the assistant, by index into generalFaqs. */
export const assistantSuggestions = [2, 1, 6].map((index) => generalFaqs[index].question);
