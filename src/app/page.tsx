import type { Metadata } from "next";

import { FileRoute } from "@/components/file-route/FileRoute";
import { AboutBand } from "@/components/home/AboutBand/AboutBand";
import { Audience } from "@/components/home/Audience/Audience";
import { HomeHero } from "@/components/home/HomeHero/HomeHero";
import { Promises } from "@/components/home/Promises/Promises";
import { ServiceGrid } from "@/components/home/ServiceGrid/ServiceGrid";
import { Steps } from "@/components/home/Steps/Steps";
import { ClosingSection } from "@/components/sections/ClosingSection/ClosingSection";
import { FaqSection } from "@/components/sections/FaqSection/FaqSection";
import { generalFaqs } from "@/content/faqs";
import { homeContent } from "@/content/home";

export const metadata: Metadata = {
  title: { absolute: `${homeContent.meta.title} | Clarity Point` },
  description: homeContent.meta.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <FileRoute variant="home">
      <HomeHero />
      <Promises />
      <ServiceGrid />
      <Audience />
      <Steps />
      <AboutBand />
      <FaqSection id="faqs" title={homeContent.faqTitle} items={generalFaqs} />
      <ClosingSection />
    </FileRoute>
  );
}
