import type { EnquiryMode, EnquiryService } from "@/config/routes";
import { looksSensitive } from "@/lib/privacy";

/**
 * The enquiry form's data and rules. Shared by the browser (instant feedback)
 * and the server action (the check that counts).
 */

export interface EnquiryValues {
  mode: EnquiryMode;
  service: EnquiryService | "";
  about: string;
  name: string;
  email: string;
  phone: string;
  time: string;
  agree: boolean;
}

export type EnquiryField = Exclude<keyof EnquiryValues, "mode">;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const REQUIRED_MESSAGE = "Please complete this field so we can reply.";
export const SENSITIVE_MESSAGE = "Please leave out ID numbers, documents and passwords";

/** Field order, used to focus the first field with a problem. */
export const FIELD_ORDER: readonly EnquiryField[] = ["service", "about", "name", "email", "agree"];

export const MAX_LENGTH: Record<Exclude<EnquiryField, "service" | "agree">, number> = {
  about: 3000,
  name: 120,
  email: 254,
  phone: 40,
  time: 120,
};

const SERVICES: readonly EnquiryService[] = [
  "company",
  "property",
  "residency",
  "individual",
  "health",
  "banking",
  "automobile",
  "trademark",
  "unsure",
];

export const emptyEnquiry = (mode: EnquiryMode = "quote", service: EnquiryService | "" = ""): EnquiryValues => ({
  mode,
  service,
  about: "",
  name: "",
  email: "",
  phone: "",
  time: "",
  agree: false,
});

export const isEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value.trim());
export const isService = (value: unknown): value is EnquiryService =>
  typeof value === "string" && (SERVICES as readonly string[]).includes(value);
export const isMode = (value: unknown): value is EnquiryMode => value === "quote" || value === "consult";

const filled = (value: string) => value.trim().length > 0;

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!values.service) errors.service = REQUIRED_MESSAGE;
  if (!filled(values.name)) errors.name = REQUIRED_MESSAGE;
  if (!isEmail(values.email)) errors.email = REQUIRED_MESSAGE;
  if (!filled(values.about)) errors.about = REQUIRED_MESSAGE;
  else if (looksSensitive(values.about)) errors.about = SENSITIVE_MESSAGE;
  if (!values.agree) errors.agree = REQUIRED_MESSAGE;
  return errors;
}

/** Which of the four steps are complete, for the file line down the form. */
export function enquiryProgress(values: EnquiryValues) {
  return {
    service: Boolean(values.service),
    about: filled(values.about) && !looksSensitive(values.about),
    contact: filled(values.name) && isEmail(values.email),
    agree: values.agree,
  };
}
