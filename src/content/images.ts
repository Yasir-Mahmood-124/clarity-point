import type { StaticImageData } from "next/image";

import logo from "@/assets/images/brand/logo.png";
import logoOnDark from "@/assets/images/brand/logo-on-dark.png";
import mark from "@/assets/images/brand/mark.png";
import bankMeetingSigning from "@/assets/images/photos/bank-meeting-signing.jpg";
import calendarPages from "@/assets/images/photos/calendar-pages.jpg";
import carShowroom from "@/assets/images/photos/car-showroom.jpg";
import deskTulips from "@/assets/images/photos/desk-tulips.jpg";
import designerSketchingMark from "@/assets/images/photos/designer-sketching-mark.jpg";
import handWritingPaper from "@/assets/images/photos/hand-writing-paper.jpg";
import healthCheckUp from "@/assets/images/photos/health-check-up.jpg";
import manCafeLaptop from "@/assets/images/photos/man-cafe-laptop.jpg";
import notebookBesideLaptop from "@/assets/images/photos/notebook-beside-laptop.jpg";
import notesOpenBook from "@/assets/images/photos/notes-open-book.jpg";
import notesWhiteLaptop from "@/assets/images/photos/notes-white-laptop.jpg";
import ownerOnPhoneCafe from "@/assets/images/photos/owner-on-phone-cafe.jpg";
import travellerBySea from "@/assets/images/photos/traveller-by-sea.jpg";
import villaGardenPool from "@/assets/images/photos/villa-garden-pool.jpg";
import villaPoolPalm from "@/assets/images/photos/villa-pool-palm.jpg";
import womanBrightTable from "@/assets/images/photos/woman-bright-table.jpg";
import womanDeskLivingRoom from "@/assets/images/photos/woman-desk-living-room.jpg";
import womanSofaLaptop from "@/assets/images/photos/woman-sofa-laptop.jpg";
import founder from "@/assets/images/team/founder.jpg";

export interface ImageAsset {
  src: StaticImageData;
  alt: string;
}

export const brandImages = {
  logo: { src: logo, alt: "Clarity Point" },
  logoOnDark: { src: logoOnDark, alt: "Clarity Point" },
  mark: { src: mark, alt: "" },
} satisfies Record<string, ImageAsset>;

export const photos = {
  ownerOnPhoneCafe: { src: ownerOnPhoneCafe, alt: "A business owner smiling while on a phone call in a cafe" },
  handWritingPaper: { src: handWritingPaper, alt: "A hand with a pen writing on a sheet of paper" },
  villaPoolPalm: { src: villaPoolPalm, alt: "A white modern villa with a pool and a palm tree" },
  womanSofaLaptop: { src: womanSofaLaptop, alt: "A woman at home on a sofa, working on a laptop" },
  notebookBesideLaptop: { src: notebookBesideLaptop, alt: "Hands writing in a notebook beside a laptop" },
  womanDeskLivingRoom: { src: womanDeskLivingRoom, alt: "A woman working at a desk in her living room" },
  notesOpenBook: { src: notesOpenBook, alt: "Hands writing notes in an open book beside a laptop" },
  womanBrightTable: { src: womanBrightTable, alt: "A woman working on a laptop at a bright table" },
  deskTulips: { src: deskTulips, alt: "A quiet desk by a window with a laptop and fresh tulips" },
  calendarPages: { src: calendarPages, alt: "Monthly calendar pages beside a laptop and a watch" },
  villaGardenPool: { src: villaGardenPool, alt: "A modern two-storey villa with a garden pool" },
  travellerBySea: { src: travellerBySea, alt: "A traveller with a backpack looking out to sea" },
  notesWhiteLaptop: { src: notesWhiteLaptop, alt: "Hands taking notes beside a white laptop" },
  manCafeLaptop: { src: manCafeLaptop, alt: "A man in a cafe working on a laptop" },
  // Service catalogue photos, free under the Unsplash License (credits in assets/images/photos/CREDITS.md).
  healthCheckUp: { src: healthCheckUp, alt: "A doctor talking with a patient across a desk in a clinic" },
  bankMeetingSigning: { src: bankMeetingSigning, alt: "Business people at a meeting table as one of them signs a document" },
  carShowroom: { src: carShowroom, alt: "New cars lined up in a bright showroom" },
  designerSketchingMark: { src: designerSketchingMark, alt: "A designer sketching a mark on tracing paper with a pencil" },
  founder: { src: founder, alt: "Hamza Akram, Director and Owner of Clarity Point" },
} satisfies Record<string, ImageAsset>;

export type PhotoKey = keyof typeof photos;
