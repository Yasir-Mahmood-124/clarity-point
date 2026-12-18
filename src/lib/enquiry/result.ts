import type { EnquiryErrors } from "./schema";

/** The endpoint the enquiry form posts to (app/api/contact/route.ts). */
export const CONTACT_ENDPOINT = "/api/contact";

/** Name of the hidden field that people leave empty and spam bots fill in. */
export const HONEYPOT_FIELD = "website";

/** The contact API's answer, shared by the route and the browser. */
export type EnquiryResult =
  | { status: "sent" }
  | { status: "invalid"; errors: EnquiryErrors }
  /** Not delivered: the visitor is asked to try again or use WhatsApp. */
  | { status: "failed" };
