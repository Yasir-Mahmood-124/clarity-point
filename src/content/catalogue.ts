import { contactHref, routes, type AdditionalServiceId, type EnquiryService, type ServiceId } from "@/config/routes";
import type { ImageRef } from "@/content/services";

/**
 * The full list of services from the client's company profile (the source of
 * truth for what Clarity Point offers). Items are the profile's own wording;
 * only bracket punctuation and "Licence" spelling are normalised.
 *
 * Four categories have a detailed page (`page`); the others are offered
 * through an enquiry until they get pages of their own.
 */

export type ServiceCategoryId =
  | "registration"
  | "visa"
  | "real-estate"
  | "health-employment"
  | "banking"
  | "automobile"
  | "intellectual-property"
  | "attestation";

export type CategoryIcon =
  | "building"
  | "passport"
  | "home"
  | "health"
  | "bank"
  | "car"
  | "trademark"
  | "stamp";

export interface ServiceCategory {
  /** Also the anchor id on the services page: /services#<id> */
  id: ServiceCategoryId;
  name: string;
  /** A short name for tight spaces: the footer, form options, chips. */
  shortName: string;
  icon: CategoryIcon;
  /** The photo on the category's card on the services page. */
  image: ImageRef;
  items: readonly string[];
  /** The detailed page that covers this category, if there is one. */
  page?: ServiceId;
  /** What the enquiry form preselects for this category. */
  enquiryService: EnquiryService;
  /** Words visitors may use for it, for the Ask assistant. */
  assistantKeywords: readonly string[];
}

export const serviceCategories: readonly ServiceCategory[] = [
  {
    id: "registration",
    name: "Registration Services",
    shortName: "Registration",
    icon: "building",
    image: { key: "signingDocument", position: "50% 50%" },
    page: "company",
    enquiryService: "company",
    items: [
      "Company Registration & De-Registration",
      "Licence Renewal & Modifications",
      "Legal Status & Shareholding Changes",
      "Corporate Tax & VAT Registration",
    ],
    assistantKeywords: ["company registration", "register a company", "register my company", "de registration", "deregistration", "shareholding", "shareholder", "vat", "corporate tax", "tax registration", "modification", "legal status"],
  },
  {
    id: "visa",
    name: "Visa Services",
    shortName: "Visas",
    icon: "passport",
    image: { key: "passportVisaStamps", position: "50% 50%" },
    page: "residency",
    enquiryService: "residency",
    items: [
      "Employment Visas, Residence Visas, Golden Visas and all types of Visas, including Free Zone Investor and Employment Visas",
      "Emirates ID Services (Issuance and Renewal)",
    ],
    assistantKeywords: ["visa", "visas", "golden", "employment visa", "investor", "emirates id", "eid", "free zone"],
  },
  {
    id: "real-estate",
    name: "Real Estate Services",
    shortName: "Real estate",
    icon: "home",
    image: { key: "houseKeysEntrance", position: "30% 40%" },
    page: "property",
    enquiryService: "property",
    items: ["Tenancy Contracts and Ejari"],
    assistantKeywords: ["ejari", "tenancy", "tenancy contract", "real estate", "rent", "lease"],
  },
  {
    id: "health-employment",
    name: "Health & Employment Services",
    shortName: "Health & employment",
    icon: "health",
    image: { key: "healthCheckUp", position: "50% 35%" },
    enquiryService: "health",
    items: [
      "Medical & Health Insurance for Visas",
      "Medical Services for Visas (Health Check-up for Employment and Residence Visas)",
    ],
    assistantKeywords: ["medical", "health", "insurance", "health insurance", "check up", "checkup", "fitness test", "medical test"],
  },
  {
    id: "banking",
    name: "Banking & Financial Services",
    shortName: "Banking & financial",
    icon: "bank",
    image: { key: "bankMeetingSigning", position: "60% 40%" },
    enquiryService: "banking",
    items: [
      "Bank Account Opening Services (For businesses and individuals)",
      "Board Resolutions, Partners Resolutions (Operational Instructions for Business Banking)",
    ],
    assistantKeywords: ["bank", "banking", "bank account", "account opening", "board resolution", "resolution", "financial"],
  },
  {
    id: "automobile",
    name: "Automobile Services",
    shortName: "Automobile",
    icon: "car",
    image: { key: "carShowroom", position: "50% 60%" },
    enquiryService: "automobile",
    items: ["Car Registration Services (For new and used cars)", "Car Insurance Services"],
    assistantKeywords: ["car", "cars", "vehicle", "automobile", "car registration", "car insurance", "mulkiya"],
  },
  {
    id: "intellectual-property",
    name: "Intellectual Property & Trademark Services",
    shortName: "Trademarks & IP",
    icon: "trademark",
    image: { key: "designerSketchingMark", position: "60% 55%" },
    enquiryService: "trademark",
    items: ["Trademark Registrations & Modifications Services", "Patent and Copyright Services"],
    assistantKeywords: ["trademark", "trade mark", "patent", "copyright", "intellectual property", "brand registration"],
  },
  {
    id: "attestation",
    name: "Attestation & Translation Services",
    shortName: "Attestation & translation",
    icon: "stamp",
    image: { key: "stampLegalDocument", position: "60% 50%" },
    page: "individual",
    enquiryService: "individual",
    items: [
      "Documents Attestation, Legal Translation, Certified Translation",
      "All types of General and Special Power of Attorney",
      "Memorandum of Association, Business Contracts Drafting",
      "Employment Contracts, Outside or Inside the Country (Preparation and Legalisation)",
    ],
    assistantKeywords: ["attestation", "attest", "translation", "power of attorney", "poa", "memorandum", "moa", "contract", "contracts", "drafting", "legalisation", "legalization"],
  },
];

/** The categories offered without a detailed page, keyed by enquiry id. */
export const additionalServices = serviceCategories.filter(
  (category): category is ServiceCategory & { enquiryService: AdditionalServiceId } => !category.page,
);

export function getCategory(id: ServiceCategoryId): ServiceCategory {
  const category = serviceCategories.find((item) => item.id === id);
  if (!category) throw new Error(`Unknown service category: ${id}`);
  return category;
}

/** The category a detailed service page belongs to. */
export function categoryForService(service: ServiceId): ServiceCategory | undefined {
  return serviceCategories.find((category) => category.page === service);
}

export const categoryHref = (category: ServiceCategory) => `${routes.services}#${category.id}`;

/** Enquiry link that preselects the category's service in the form. */
export const categoryEnquiryHref = (category: ServiceCategory) => contactHref("quote", category.enquiryService);
