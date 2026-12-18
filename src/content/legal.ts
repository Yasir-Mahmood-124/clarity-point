/**
 * Legal page copy. A section's text may contain {privacyEmail}, which the
 * page renders as a mail link to the privacy address in siteConfig.
 */
export interface LegalSection {
  title?: string;
  paragraphs: string[];
}

export interface LegalPage {
  title: string;
  sections: LegalSection[];
}

export const PRIVACY_EMAIL_TOKEN = "{privacyEmail}";

export const privacyPolicy: LegalPage = {
  title: "Privacy Policy",
  sections: [
    {
      title: "What we collect",
      paragraphs: [
        "We collect the details you enter in our form, such as your name, email, phone number, service and message. If we work together, we also collect the documents needed for the agreed task.",
      ],
    },
    {
      title: "Why we use it",
      paragraphs: ["We use your information to reply, prepare a quote, carry out the agreed work and keep required records."],
    },
    {
      title: "Who we share it with",
      paragraphs: [
        "We share only what is needed with the authorities, providers or specialists involved in your task. We do not sell your information.",
      ],
    },
    {
      title: "How long we keep it",
      paragraphs: [
        "We keep enquiry details for as long as we need them to reply and prepare your quote. We keep client files for as long as record-keeping rules require. You can ask us for the period that applies to your file.",
      ],
    },
    {
      title: "Where it is stored",
      paragraphs: [
        "Your information is held with our website, email and file storage providers. You can ask us for the current list of providers and the countries they use.",
      ],
    },
    {
      title: "Cookies",
      paragraphs: [
        "This website uses the cookies it needs to work. If we add analytics or advertising cookies, we will list them here.",
      ],
    },
    {
      title: "Your choices",
      paragraphs: [
        `You can ask to see, correct or delete your information, subject to legal record-keeping duties. Contact ${PRIVACY_EMAIL_TOKEN}.`,
      ],
    },
  ],
};

export const termsOfService: LegalPage = {
  title: "Terms of Service",
  sections: [
    { title: "Scope", paragraphs: ["Each quote lists the work included. Work outside it needs a new written agreement."] },
    {
      title: "Fees",
      paragraphs: [
        "Our fee and third-party charges are shown separately. Payment terms, any deposit and VAT are set out in your written quote before you agree.",
      ],
    },
    {
      title: "Your responsibilities",
      paragraphs: ["You provide accurate information, approve costs and meet any steps that need you in person."],
    },
    {
      title: "Authority decisions",
      paragraphs: ["We do not control the decisions or processing times of authorities or third parties."],
    },
    {
      title: "Cancellation and refunds",
      paragraphs: ["The notice period and any refund are set out in your written quote before you agree."],
    },
    {
      title: "Governing law",
      paragraphs: ["These terms follow the laws that apply in the Emirate of Dubai, United Arab Emirates."],
    },
  ],
};

export const disclaimer: LegalPage = {
  title: "Disclaimer",
  sections: [
    {
      paragraphs: [
        "Clarity Point provides document clearing, coordination and follow-up services. We are not a government authority or a law firm, and we do not give legal, tax or investment advice.",
        "Information on this website is general and may change. The relevant authority decides every application, requirement and processing time. Check your own case before you act.",
        "Sample cases marked as fictional do not describe real clients or results.",
      ],
    },
  ],
};

/**
 * The notice shown on a visitor's first visit: the disclaimer page's opening
 * sentence, word for word, with a link to the full text.
 */
export const disclaimerNotice = {
  title: disclaimer.title,
  text: disclaimer.sections[0]?.paragraphs[0] ?? "",
  readMore: "Read the full disclaimer",
  accept: "Accept and continue",
};

/** The page's opening paragraph doubles as its meta description. */
export const legalDescription = (page: LegalPage) =>
  (page.sections[0]?.paragraphs[0] ?? "").replace(PRIVACY_EMAIL_TOKEN, "us");
