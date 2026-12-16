import type { EnquiryMode, EnquiryService } from "@/config/routes";
import type { ImageRef } from "@/content/services";
import { additionalServices, type CategoryIcon } from "@/content/catalogue";
import type { PhotoKey } from "@/content/images";

/** A choice in the enquiry form: a photo, an icon, or neither (full width). */
export interface ServiceOption {
  id: EnquiryService;
  label: string;
  thumbnail?: PhotoKey;
  icon?: CategoryIcon;
}

export const contactContent = {
  meta: {
    title: "Contact our document clearing team in Dubai",
    description:
      "Tell us what is open and when it is due. We aim to reply within one business day, Dubai time.",
  },
  hero: {
    title: "Contact our document clearing team in Dubai",
    lead: "Tell us what is open and when it is due. We aim to reply within one business day, Dubai time.",
    image: { key: "manCafeLaptop", position: "40% 50%" } satisfies ImageRef,
  },
  picker: [
    {
      mode: "consult",
      title: "Private consultation.",
      text: "Best if your situation is urgent, unclear or involves several documents.",
      cta: "Request a private consultation",
    },
    {
      mode: "quote",
      title: "Written quote.",
      text: "Best if you know what you need and want the cost in writing.",
      cta: "Get a written quote",
    },
  ] satisfies Array<{ mode: EnquiryMode; title: string; text: string; cta: string }>,
  form: {
    title: "Start an enquiry",
    modeLegend: "What would you like?",
    modes: { consult: "Private consultation", quote: "Written quote" } satisfies Record<EnquiryMode, string>,
    modeHint: {
      consult: "Best if your situation is urgent, unclear or involves several documents.",
      quote: "Best if you know what you need and want the cost in writing.",
    } satisfies Record<EnquiryMode, string>,
    serviceLegend: "Which service do you need?",
    services: [
      { id: "company", label: "Company files", thumbnail: "handWritingPaper" },
      { id: "property", label: "Property", thumbnail: "villaPoolPalm" },
      { id: "residency", label: "Residency", thumbnail: "womanSofaLaptop" },
      { id: "individual", label: "Individual documents", thumbnail: "notebookBesideLaptop" },
      // The profile's categories without a page of their own.
      ...additionalServices.map((category) => ({
        id: category.enquiryService,
        label: category.shortName,
        icon: category.icon,
      })),
      { id: "unsure", label: "I am not sure yet" },
    ] satisfies ServiceOption[],
    about: { label: "What is open, and when is it due?", hint: "Please leave out ID numbers, documents and passwords" },
    documentTip:
      "What we need for a quote: type of document, original and required language, number of pages, deadline, and where the document will be used.",
    name: { label: "Your name" },
    email: { label: "Email address", hint: "We will reply here" },
    phone: { label: "WhatsApp or phone", hint: "Include your country code" },
    time: { label: "Best time to contact you", hint: "Include your city or time zone" },
    optional: "(optional)",
    agree: { before: "I have read the ", link: "Privacy Policy" },
    submit: { consult: "Request my consultation", quote: "Request my written quote", sending: "Sending" },
    failed: "Your enquiry was not sent. Please try again or contact us on WhatsApp.",
    sent: {
      title: "Thank you.",
      text: "We have received your enquiry and aim to reply within one business day, Dubai time. Please wait for our reply before sending any documents.",
      back: "Back to the homepage",
    },
  },
  preview: {
    title: "Your enquiry",
    request: "Request",
    service: "Service",
    about: "What is open",
    replyTo: "Reply to",
  },
  team: {
    title: "Speak to our Dubai team",
    whatsapp: "WhatsApp",
    call: "Call our Dubai team",
    email: "Email us",
    hours: "Business hours",
  },
  office: {
    title: "Our Dubai office",
    note: "Please arrange a time before you visit.",
    directions: "Get directions",
    copy: "Copy address",
    copied: "Copied",
    pinAlt: "Our office on the map",
  },
};
