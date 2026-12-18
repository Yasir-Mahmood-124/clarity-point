import { MAX_LENGTH, isMode, isService, type EnquiryValues } from "./schema";

const clip = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** Rebuilds the values from untrusted input, keeping only known fields. */
export function sanitiseEnquiry(input: unknown): EnquiryValues {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  return {
    mode: isMode(raw.mode) ? raw.mode : "quote",
    service: isService(raw.service) ? raw.service : "",
    about: clip(raw.about, MAX_LENGTH.about),
    name: clip(raw.name, MAX_LENGTH.name),
    email: clip(raw.email, MAX_LENGTH.email),
    phone: clip(raw.phone, MAX_LENGTH.phone),
    time: clip(raw.time, MAX_LENGTH.time),
    agree: raw.agree === true,
  };
}
