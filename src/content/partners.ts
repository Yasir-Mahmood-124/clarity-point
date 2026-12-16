import type { StaticImageData } from "next/image";

import difc from "@/assets/images/partners/difc.png";
import ifza from "@/assets/images/partners/ifza.png";
import meydanFreeZone from "@/assets/images/partners/meydan-free-zone.png";
import rakez from "@/assets/images/partners/rakez.png";
import saifZone from "@/assets/images/partners/saif-zone.png";
import spcFreeZone from "@/assets/images/partners/spc-free-zone.png";
import tasheel from "@/assets/images/partners/tasheel.png";
import uaqFtz from "@/assets/images/partners/uaq-ftz.png";

export interface Partner {
  name: string;
  /**
   * The partner's official logo, taken from its own website (sources in
   * assets/images/partners/SOURCES.md). Without one, the name is set as a
   * wordmark; no logo is ever drawn for a partner.
   */
  logo?: StaticImageData;
}

/** Partnerships, word for word from the client's company profile. */
export const partnersContent = {
  title: "Partnerships",
  lead: "We are proud partners of leading free zones and authorities, including",
  partners: [
    { name: "DIFC", logo: difc },
    { name: "Meydan Free Zone", logo: meydanFreeZone },
    { name: "IFZA", logo: ifza },
    { name: "SAIF Zone", logo: saifZone },
    { name: "RAKEZ", logo: rakez },
    { name: "UAQ FTZ", logo: uaqFtz },
    // TODO(launch): no official logo file could be found online for these two; add one if the client has it.
    { name: "Fujairah Free Zone" },
    { name: "SPC Free Zone", logo: spcFreeZone },
    { name: "Tasheel", logo: tasheel },
    { name: "AMER" },
  ] satisfies Partner[],
  more: "and many others",
  marquee: { label: "Our partners" },
};

export const partnerNames = partnersContent.partners.map((partner) => partner.name);
