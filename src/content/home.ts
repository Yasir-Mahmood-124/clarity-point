import { siteConfig } from "@/config/site";
import { serviceCategories } from "@/content/catalogue";
import type { PhotoKey } from "@/content/images";
import { partnersContent } from "@/content/partners";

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
    image: { key: "dubaiSkylineHighway" as PhotoKey, position: "62% 45%" },
  },
  /** Figures from the company profile, shown under the hero. */
  facts: {
    label: "Clarity Point at a glance",
    items: [
      { value: String(siteConfig.yearsOfExperience), label: "Years of industry experience" },
      { value: String(serviceCategories.length), label: "Service categories" },
      { value: `${partnersContent.partners.length}+`, label: "Free zone and authority partners" },
      { value: "1", label: "Named coordinator for your file" },
    ],
  },
  promises: {
    label: "Our commitment",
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
    label: "Services",
    title: "What do you need help with in the UAE?",
    /** Link under the four cards to the full list on the services page. */
    moreLabel: "More services",
  },
  audience: {
    label: "Who we help",
    title: "Support for owners who cannot be in Dubai",
    image: { key: "passportsInHand" as PhotoKey, position: "50% 45%" },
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
    label: "How it works",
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
    label: "About us",
    title: "Local follow-up. Your decisions.",
    text: "Clarity Point Documents Clearing Services L.L.C. is a document clearing company in Dubai. We coordinate and follow up on paperwork. You approve costs and sign documents, and the relevant UAE authority decides the outcome.",
    image: { key: "dubaiBusinessDistrict" as PhotoKey, position: "35% 50%" },
  },
  faqTitle: "UAE paperwork questions, answered",
};
