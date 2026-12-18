/**
 * Business details used across the site. The tagline and experience come
 * from the client's company profile. Phone, email and office area were
 * confirmed by the client in December 2026 and replace the profile's.
 * Values marked TODO still need real details before launch.
 */

export const siteConfig = {
  name: "Clarity Point",
  legalName: "Clarity Point Documents Clearing Services L.L.C.",
  legalNameArabic: "كلاريتي بوينت لخدمات متابعة المعاملات ش.ذ.م.م",
  description:
    "Clarity Point is a document clearing company in Dubai that follows up on UAE paperwork for owners abroad.",
  tagline: "Simplifying Business, Securing Success",
  yearsOfExperience: 17,

  // TODO(launch): production origin, used for canonical URLs and Open Graph.
  // An empty value counts as unset, so a blank line in .env cannot break URLs.
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",

  /** Shown only in the footer, at the client's request. */
  licence: {
    tradeLicence: "1434162",
    dul: "DY9907",
  },

  /** One mobile number serves calls and WhatsApp; one address serves all email. */
  contact: {
    phone: { display: "+971 55 786 4289", href: "tel:+971557864289" },
    whatsapp: { display: "+971 55 786 4289", number: "971557864289" },
    email: { display: "contact@claritypoint.ae", href: "mailto:contact@claritypoint.ae" },
    privacyEmail: { display: "contact@claritypoint.ae", href: "mailto:contact@claritypoint.ae" },
  },

  /**
   * The client asked for the area only: no street address, map pin or
   * directions link. Visits are by appointment.
   */
  office: {
    area: "Dubai Investment Park 1, Dubai, UAE",
    lines: ["Dubai Investment Park 1", "Dubai, UAE"],
    copyText: "Clarity Point Documents Clearing Services L.L.C., Dubai Investment Park 1, Dubai, UAE",
  },

  hours: {
    label: "Monday to Friday, 9:00 am to 6:00 pm, Dubai time (GMT+4)",
    /** Dubai has no daylight saving, so a fixed offset is exact. */
    utcOffsetHours: 4,
    openHour: 9,
    closeHour: 18,
    /** 0 = Sunday ... 6 = Saturday */
    workingDays: [1, 2, 3, 4, 5],
  },

  // TODO(launch): real social profile URLs.
  social: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
  ],

  copyrightYear: 2026,
} as const;

export type SiteConfig = typeof siteConfig;
