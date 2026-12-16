import { contactHref } from "@/config/routes";

import type { LinkCta } from "./services";

export const servicesPageContent = {
  meta: {
    title: "Document clearing services in Dubai",
    description:
      "Document clearing means preparing, coordinating and following up on paperwork for UAE authorities and other organisations. Clarity Point does this for people who cannot attend every appointment in Dubai.",
  },
  hero: {
    title: "Document clearing services in Dubai",
    lead: "Document clearing means preparing, coordinating and following up on paperwork for UAE authorities and other organisations. Clarity Point does this for people who cannot attend every appointment in Dubai.",
  },
  listTitle: "Choose the support you need",
  closing: {
    title: "Not sure which service fits?",
    text: "Describe the letter, notice or task in your own words. We will tell you which service fits, or if we cannot help.",
    cta: { label: "Request a private consultation", href: contactHref("consult", "unsure") } satisfies LinkCta,
  },
};
