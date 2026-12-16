/**
 * Business details used across the site. Values marked TODO are the design's
 * placeholders and must be replaced with real details before launch.
 */

export const siteConfig = {
  name: "Clarity Point",
  legalName: "Clarity Point Documents Clearing Services L.L.C.",
  legalNameArabic: "كلاريتي بوينت لخدمات متابعة المعاملات ش.ذ.م.م",
  description:
    "Clarity Point is a document clearing company in Dubai that follows up on UAE paperwork for owners abroad.",

  // TODO(launch): production origin, used for canonical URLs and Open Graph.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  licence: {
    tradeLicence: "1434162",
    dul: "DY9907",
    // TODO(launch): link to the official licence verification page.
    verifyUrl: "#",
  },

  contact: {
    // TODO(launch): real phone numbers and email addresses.
    phone: { display: "+971 4 000 0000", href: "tel:+97140000000" },
    whatsapp: { display: "+971 50 000 0000", number: "971500000000" },
    email: { display: "hello@claritypoint.ae", href: "mailto:hello@claritypoint.ae" },
    privacyEmail: { display: "privacy@claritypoint.ae", href: "mailto:privacy@claritypoint.ae" },
  },

  office: {
    area: "Business Bay, Dubai, UAE",
    lines: ["Office 1204, Marasi Drive,", "Business Bay, Dubai, UAE"],
    copyText:
      "Clarity Point Documents Clearing Services L.L.C., Office 1204, Marasi Drive, Business Bay, Dubai, UAE",
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=Marasi+Drive+Business+Bay+Dubai",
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
