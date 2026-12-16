import type { PhotoKey } from "@/content/images";

export const homeContent = {
  meta: {
    title: "Document clearing company in Dubai for owners abroad",
    description:
      "Clarity Point helps business owners, property owners and individuals deal with open paperwork in the UAE. One coordinator in Dubai, a written quote before work starts, and regular updates.",
  },
  hero: {
    label: "Licensed document clearing company in Dubai",
    title: "UAE paperwork, followed up in Dubai while you are abroad",
    lead: "Clarity Point helps business owners, property owners and individuals deal with open paperwork in the UAE. You get one coordinator in Dubai, a written quote before work starts, and regular updates until your file is handed over.",
    image: { key: "ownerOnPhoneCafe" as PhotoKey, position: "30% 0%" },
  },
  promises: {
    title: "Know the cost, the contact and the next step",
    items: [
      {
        icon: "costs",
        title: "Clear costs first.",
        text: "You receive an itemised quote that separates our fee from third-party charges.",
      },
      {
        icon: "contact",
        title: "One point of contact.",
        text: "A named coordinator in Dubai handles your questions.",
      },
      {
        icon: "updates",
        title: "Updates you can plan around.",
        text: "Every update tells you when the next one is coming, even if there is a delay.",
      },
    ] as const,
  },
  services: {
    title: "What do you need help with in the UAE?",
    /** Link under the four cards to the full list on the services page. */
    moreLabel: "More services",
  },
  audience: {
    title: "Support for owners who cannot be in Dubai",
    image: { key: "womanDeskLivingRoom" as PhotoKey, position: "60% 25%" },
    items: [
      { who: "Business owners", text: "with a UAE company, a renewal date or an unfinished application" },
      { who: "Property owners", text: "who have received a notice, request or form from Dubai" },
      {
        who: "Individuals and families",
        text: "preparing residency or personal documents from another country",
      },
      { who: "Assistants and family offices", text: "authorised to manage paperwork for someone else" },
    ],
  },
  steps: {
    title: "Three steps from first question to final file",
    items: [
      {
        title: "Before you agree.",
        text: "Tell us the task and the deadline. We confirm the scope and send a written quote.",
      },
      { title: "While work is underway.", text: "We follow up and report what changed, who acts next and when." },
      { title: "At handover.", text: "You receive your records and a list of anything still open." },
    ],
    linkLabel: "See how it works",
  },
  about: {
    title: "Local follow-up. Your decisions.",
    text: "Clarity Point Documents Clearing Services L.L.C. is a document clearing company in Dubai. We coordinate and follow up on paperwork. You approve costs and sign documents, and the relevant UAE authority decides the outcome.",
    image: { key: "notesOpenBook" as PhotoKey, position: "50% 60%" },
  },
  faqTitle: "UAE paperwork questions, answered",
};
