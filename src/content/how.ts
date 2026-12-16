import { primaryCtas } from "@/content/common";

export interface JourneyStage {
  /** Short name for the stage navigation */
  name: string;
  title: string;
  points: string[];
}

export const howContent = {
  meta: {
    title: "How we follow up on your UAE paperwork",
    description:
      "Work starts only after you approve a written scope and quote. From then on, every update tells you what changed, who acts next and when you will hear from us again.",
  },
  hero: {
    title: "How we follow up on your UAE paperwork",
    lead: "Work starts only after you approve a written scope and quote. From then on, every update tells you what changed, who acts next and when you will hear from us again.",
  },
  stages: [
    {
      name: "Before you agree",
      title: "Before you agree: scope and cost in writing",
      points: [
        "You tell us the task, the deadline and how to contact you",
        "We check what can be coordinated from Dubai",
        "We tell you what you must do yourself",
        "You receive an itemised quote and the name of your coordinator",
      ],
    },
    {
      name: "While work is underway",
      title: "While work is underway: updates with a next step",
      points: [
        "We confirm what has been checked",
        "We list what is still missing",
        "We give you the time of the next update",
        "We ask for written approval before any extra charge",
      ],
    },
    {
      name: "At handover",
      title: "At handover: your records in one place",
      points: [
        "You receive the records and receipts collected for your file",
        "You see the final cost against the approved quote",
        "You get a list of anything still open and upcoming dates we know about",
      ],
    },
  ] satisfies JourneyStage[],
  example: {
    label: "Fictional example",
    title: "Example: an owner in London with an open application",
    paragraphs: [
      "An owner in London has a company application open in Dubai and cannot see why it has stopped. The coordinator reviews the records and finds a missing receipt.",
      "Finding it needs a paid archive search. The coordinator sends the revised total and waits. No extra charge is added until the owner agrees in writing.",
    ],
  },
  quote: {
    title: "What is included in your quote?",
    note: "If something changes, you receive a revised total. Extra work waits for your agreement.",
    columns: ["Part of the quote", "What it means"] as const,
    rows: [
      { part: "Our fee", meaning: "What Clarity Point charges for the agreed work" },
      { part: "Third-party charges", meaning: "Government, translation or other outside costs, listed separately" },
      { part: "Estimates", meaning: "Amounts that may change, clearly labelled" },
      { part: "Not included", meaning: "Work or costs outside the agreed scope" },
    ],
  },
  closing: {
    title: "Start with a written quote",
    text: "Tell us the task and the deadline. You decide after you have seen the scope and cost.",
    ctas: [primaryCtas.quote, primaryCtas.consult],
  },
};
