import type { StaticImageData } from "next/image";

import bankMeetingSigning from "@/assets/images/photos/bank-meeting-signing.jpg";
import carShowroom from "@/assets/images/photos/car-showroom.jpg";
import dubaiSkylineHighway from "@/assets/images/photos/dubai-skyline-highway.jpg";
import designerSketchingMark from "@/assets/images/photos/designer-sketching-mark.jpg";
import healthCheckUp from "@/assets/images/photos/health-check-up.jpg";
import passportsInHand from "@/assets/images/photos/passports-in-hand.jpg";
import signingDocument from "@/assets/images/photos/signing-document.jpg";
import passportVisaStamps from "@/assets/images/photos/passport-visa-stamps.jpg";
import houseKeysEntrance from "@/assets/images/photos/house-keys-entrance.jpg";
import stampLegalDocument from "@/assets/images/photos/stamp-legal-document.jpg";
import dubaiBusinessDistrict from "@/assets/images/photos/dubai-business-district.jpg";
import dubaiSkyscrapersHighway from "@/assets/images/photos/dubai-skyscrapers-highway.jpg";
import sheikhZayedRoadTowers from "@/assets/images/photos/sheikh-zayed-road-towers.jpg";
import founder from "@/assets/images/team/founder.jpg";

export interface ImageAsset {
  src: StaticImageData;
  alt: string;
}

export const photos = {
  dubaiSkylineHighway: {
    src: dubaiSkylineHighway,
    alt: "The Burj Khalifa and the Sheikh Zayed Road towers above a highway interchange in Dubai",
  },
  passportsInHand: { src: passportsInHand, alt: "Two hands holding up passports in a city square abroad" },
  signingDocument: { src: signingDocument, alt: "A hand signing an official form with a pen" },
  passportVisaStamps: { src: passportVisaStamps, alt: "An open passport with entry and visa stamps" },
  houseKeysEntrance: { src: houseKeysEntrance, alt: "A hand holding house keys at the entrance of a home" },
  stampLegalDocument: { src: stampLegalDocument, alt: "A rubber stamp resting on an official printed document" },
  dubaiBusinessDistrict: { src: dubaiBusinessDistrict, alt: "The Museum of the Future, covered in Arabic calligraphy, beside towers on Sheikh Zayed Road, Dubai" },
  dubaiSkyscrapersHighway: { src: dubaiSkyscrapersHighway, alt: "Dubai towers along Sheikh Zayed Road and its metro line" },
  sheikhZayedRoadTowers: { src: sheikhZayedRoadTowers, alt: "Sheikh Zayed Road towers and the Burj Khalifa at dusk, Dubai" },
  // Service catalogue photos, free under the Unsplash License (credits in assets/images/photos/CREDITS.md).
  healthCheckUp: { src: healthCheckUp, alt: "A doctor talking with a patient across a desk in a clinic" },
  bankMeetingSigning: { src: bankMeetingSigning, alt: "Business people at a meeting table as one of them signs a document" },
  carShowroom: { src: carShowroom, alt: "New cars lined up in a bright showroom" },
  designerSketchingMark: { src: designerSketchingMark, alt: "A designer sketching a mark on tracing paper with a pencil" },
  founder: { src: founder, alt: "Hamza Akram, Director and Owner of Clarity Point" },
} satisfies Record<string, ImageAsset>;

export type PhotoKey = keyof typeof photos;
