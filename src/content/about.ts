import { siteConfig } from "@/config/site";
import type { ImageRef } from "@/content/services";

/*
 * The company overview, mission, reasons and founder text come word for word
 * from the client's company profile.
 */

export type ReasonIcon = "award" | "globe" | "layers" | "speed" | "sliders" | "shield";

export interface Reason {
  name: string;
  text: string;
  icon: ReasonIcon;
}

export interface FounderProfile {
  name: string;
  role: string;
  /** Shown in place of a portrait while `photo` is not set. */
  monogram: string;
  /** The founder's portrait, once supplied (a key in content/images.ts). */
  photo?: ImageRef;
  text: string;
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
    image: { key: "dubaiBusinessDistrict", position: "35% 50%" } satisfies ImageRef,
  },
  overview: {
    title: "Company overview",
    text: `ClarityPoint Documents Clearing Services is a trusted partner for businesses worldwide, offering comprehensive corporate services. With ${siteConfig.yearsOfExperience} years of industry experience, we specialize in document clearing and business setup solutions, ensuring seamless operations for our clients. With a client-focused approach, we aim to simplify complex legal and corporate procedures, allowing businesses to thrive.`,
    stat: { value: `${siteConfig.yearsOfExperience}`, label: "years of industry experience" },
    tagline: siteConfig.tagline,
    clientele: {
      title: "Global clientele",
      text: "Over the years, we have helped numerous businesses from diverse industries, providing efficient services that have supported their operational success and compliance requirements.",
    },
  },
  mission: {
    title: "Our mission",
    text: "To provide hassle-free, efficient, and reliable corporate services that help businesses navigate regulatory requirements with ease and to deliver dependable, timely, and professional services that support the growth and success of businesses by providing expert solutions in corporate documentation, visa services, and legal matters.",
    aim: "We aim to be the leading provider of document clearing solutions in the UAE and beyond.",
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
  reasons: {
    title: "Why choose us",
    items: [
      {
        name: "Expertise",
        icon: "award",
        text: `With over ${siteConfig.yearsOfExperience} years of experience, we have deep industry knowledge and a strong track record of successfully navigating complex legal and corporate processes.`,
      },
      {
        name: "Global Reach",
        icon: "globe",
        text: "We cater to clients from all over the world, providing solutions tailored to their business requirements.",
      },
      {
        name: "Comprehensive Services",
        icon: "layers",
        text: "From corporate documentation to health services for visa processing, we offer a one-stop solution for all your business and legal needs.",
      },
      {
        name: "Efficiency & Speed",
        icon: "speed",
        text: "Our team is dedicated to delivering services quickly and effectively, ensuring minimal downtime for your business.",
      },
      {
        name: "Tailored Solutions",
        icon: "sliders",
        text: "Every client is unique, and we provide customized services to meet specific needs, making business operations as seamless as possible.",
      },
      {
        name: "Trust & Reliability",
        icon: "shield",
        text: "We value long-term relationships built on professionalism, transparency, and trust.",
      },
    ] satisfies Reason[],
  },
  licence: {
    title: "Licensed in Dubai",
  },
  team: {
    title: "The people handling your file",
    founder: {
      name: "Hamza Akram",
      role: "Director and Owner",
      monogram: "HA",
      photo: { key: "founder", position: "50% 25%" },
      text: `With more than ${siteConfig.yearsOfExperience} years of experience, Hamza Akram has built an extensive portfolio of services, delivering exceptional outcomes for clients worldwide. Hamza Akram specializes in providing tailored corporate solutions; ensuring clients receive top-notch advice, strategic guidance, and results-driven service.`,
    } satisfies FounderProfile,
  },
  office: {
    title: "Based in Dubai, working with owners abroad",
    text: "Our team works from Dubai Investment Park 1, Dubai, UAE. We arrange calls around your time zone and confirm every next step in writing.",
    image: { key: "dubaiSkyscrapersHighway", position: "60% 60%" } satisfies ImageRef,
  },
  closing: {
    title: "Talk to the person who will follow up",
  },
};
