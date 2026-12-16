import type { ImageRef } from "@/content/services";

export interface TeamMember {
  role: string;
  text: string;
  photo: ImageRef;
}

export const aboutContent = {
  meta: {
    title: "About Clarity Point, a document clearing company in Dubai",
    description:
      "Clarity Point Documents Clearing Services L.L.C. helps business owners, property owners and individuals follow up on UAE paperwork when they cannot attend every appointment.",
  },
  hero: {
    title: "About Clarity Point, a document clearing company in Dubai",
    lead: "Clarity Point Documents Clearing Services L.L.C. helps business owners, property owners and individuals follow up on UAE paperwork when they cannot attend every appointment.",
    image: { key: "womanBrightTable", position: "62% 50%" } satisfies ImageRef,
  },
  story: {
    title: "Why we started",
    text: "Clarity Point was started after seeing owners abroad wait weeks for a simple answer about their paperwork. The idea was to give each client one person in Dubai, a clear cost and a date for the next update.",
  },
  scope: {
    title: "What we do, and what stays with you",
    weDo: {
      title: "We do",
      items: [
        "Review files and list open items",
        "Organise documents and checklists",
        "Follow up with providers and senders",
        "Separate our fees from outside charges",
      ],
    },
    weDoNot: {
      title: "We do not",
      items: [
        "Give legal, tax or investment advice",
        "Guarantee approvals or processing times",
        "Sign or accept anything on your behalf",
        "Add costs without your agreement",
      ],
    },
  },
  values: {
    title: "How we work",
    items: [
      { name: "Clear:", text: "we say what changed, who acts next and when." },
      { name: "Careful:", text: "we ask for documents only when they are needed, through an agreed channel." },
      { name: "Honest:", text: "we tell you when something is outside our scope or still unknown." },
      { name: "Accountable:", text: "one named person is responsible for keeping you updated." },
    ],
  },
  licence: {
    title: "Licensed in Dubai",
  },
  team: {
    title: "The people handling your file",
    members: [
      {
        role: "Founder",
        text: "Sets how every file is handled, from the first scope and quote to the final record.",
        photo: { key: "founder", position: "50% 20%" },
      },
      {
        role: "Client Coordinator",
        text: "Your named contact in Dubai. Follows up on your paperwork and sends each update.",
        photo: { key: "clientCoordinator", position: "50% 20%" },
      },
    ] satisfies TeamMember[],
  },
  office: {
    title: "Based in Dubai, working with owners abroad",
    text: "Our team works from Business Bay, Dubai, UAE. We arrange calls around your time zone and confirm every next step in writing.",
    image: { key: "deskTulips", position: "30% 60%" } satisfies ImageRef,
  },
  closing: {
    title: "Talk to the person who will follow up",
  },
};
