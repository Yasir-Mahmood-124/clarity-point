import { contactHref } from "@/config/routes";
import type { CtaLink } from "@/content/services";

/** Shown under every call to action that starts a conversation. */
export const firstMessageNote = "Please do not send passports, ID numbers or passwords in your first message.";

export const primaryCtas = {
  consult: { label: "Request a private consultation", href: contactHref("consult") },
  quote: { label: "Get a written quote", href: contactHref("quote") },
} satisfies Record<string, CtaLink>;

export const verifyLicenceLabel = "Verify our Dubai licence";

/** The closing section used on the home page and every service page. */
export const waitingInUae = {
  title: "What is waiting for you in the UAE?",
  text: "Tell us what is open and when it is due. We will reply with the next step.",
};

export interface ExampleStage {
  name: string;
  whatChanged: string;
  whoActsNext: string;
  nextUpdate: string;
}

/** The fictional file shown on the home page and the How It Works page. */
/** The colour theme control in the header */
export const themeSwitcher = {
  legend: "Theme",
  options: {
    light: "Light",
    dark: "Dark",
    system: "System",
  },
} as const;

export const exampleFile = {
  label: "Fictional example",
  title: "Company application in Dubai",
  subtitle: "Owner in London. Why has it stopped?",
  ariaLabel: "Fictional example of a file being followed up",
  stages: [
    {
      name: "Open",
      whatChanged: "The application has stopped, and the owner cannot see why.",
      whoActsNext: "The coordinator",
      nextUpdate: "After the review",
    },
    {
      name: "Checked",
      whatChanged: "A receipt is missing. Finding it needs a paid archive search.",
      whoActsNext: "The coordinator",
      nextUpdate: "With the revised total",
    },
    {
      name: "Updated",
      whatChanged: "The revised total is sent. No extra charge is added yet.",
      whoActsNext: "The owner, in writing",
      nextUpdate: "When the owner replies",
    },
    {
      name: "Completed",
      whatChanged: "The owner agreed, and the receipt is in the file.",
      whoActsNext: "No one, item closed",
      nextUpdate: "At handover",
    },
  ] satisfies ExampleStage[],
};
