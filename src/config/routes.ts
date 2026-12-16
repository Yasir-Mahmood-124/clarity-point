export const routes = {
  home: "/",
  about: "/about",
  services: "/services",
  company: "/services/company-files-renewals",
  property: "/services/property-paperwork",
  residency: "/services/residency-documents",
  individual: "/services/individual-documents",
  howItWorks: "/how-it-works",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
  disclaimer: "/disclaimer",
  homeFaqs: "/#faqs",
  allServices: "/services#all-services",
} as const;

/** Services with their own detailed page. */
export type ServiceId = "company" | "property" | "residency" | "individual";
/** Services offered without a page of their own (see content/catalogue.ts). */
export type AdditionalServiceId = "health" | "banking" | "automobile" | "trademark";
export type EnquiryService = ServiceId | AdditionalServiceId | "unsure";
export type EnquiryMode = "consult" | "quote";

export const mainNav = [
  { label: "Home", href: routes.home },
  { label: "About Us", href: routes.about },
  { label: "Services", href: routes.services },
  { label: "How It Works", href: routes.howItWorks },
  { label: "Contact Us", href: routes.contact },
] as const;

export const legalNav = [
  { label: "Privacy Policy", href: routes.privacy },
  { label: "Terms of Service", href: routes.terms },
  { label: "Disclaimer", href: routes.disclaimer },
] as const;

export const ENQUIRY_ANCHOR = "enquiry";

/**
 * Link to the enquiry form with the request type and service already chosen.
 * The contact page reads these parameters and scrolls to the form.
 */
export function contactHref(mode: EnquiryMode, service?: EnquiryService): string {
  const params = new URLSearchParams({ mode });
  if (service) params.set("service", service);
  return `${routes.contact}?${params.toString()}#${ENQUIRY_ANCHOR}`;
}
