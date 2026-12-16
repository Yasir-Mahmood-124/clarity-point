/**
 * Business details used across the site. Contact details, office, tagline
 * and experience come from the client's company profile (the source of
 * truth). Values marked TODO still need real details before launch.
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
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  licence: {
    tradeLicence: "1434162",
    dul: "DY9907",
    // TODO(launch): link to the official licence verification page.
    verifyUrl: "#",
  },

  /** One mobile number serves calls and WhatsApp; one address serves all email. */
  contact: {
    phone: { display: "+971 50 786 4289", href: "tel:+971507864289" },
    whatsapp: { display: "+971 50 786 4289", number: "971507864289" },
    email: { display: "iemail786@icloud.com", href: "mailto:iemail786@icloud.com" },
    privacyEmail: { display: "iemail786@icloud.com", href: "mailto:iemail786@icloud.com" },
  },

  office: {
    area: "Sheikh Zayed Road, Dubai, UAE",
    lines: ["Office 1, Sheikh Rashid Building,", "Sheikh Zayed Road, Dubai, UAE"],
    copyText:
      "Clarity Point Documents Clearing Services L.L.C., Office 1, Sheikh Rashid Building, Sheikh Zayed Road, Dubai, UAE",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sheikh+Rashid+Building+Sheikh+Zayed+Road+Dubai",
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
