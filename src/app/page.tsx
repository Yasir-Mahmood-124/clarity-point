import type { Metadata } from "next";

import { FileRoute } from "@/components/file-route/FileRoute";
import { AboutBand } from "@/components/home/AboutBand/AboutBand";
import { Audience } from "@/components/home/Audience/Audience";
import { HomeHero } from "@/components/home/HomeHero/HomeHero";
import { Promises } from "@/components/home/Promises/Promises";
import { ServiceGrid } from "@/components/home/ServiceGrid/ServiceGrid";
import { Steps } from "@/components/home/Steps/Steps";
import { PageSection } from "@/components/page/PageSection/PageSection";
import { ClosingSection } from "@/components/sections/ClosingSection/ClosingSection";
import { FaqSection } from "@/components/sections/FaqSection/FaqSection";
import { PartnersList } from "@/components/sections/PartnersList/PartnersList";
import { generalFaqs } from "@/content/faqs";
import { homeContent } from "@/content/home";
import { partnersContent } from "@/content/partners";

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
      <PageSection title={partnersContent.title}>
        <PartnersList />
      </PageSection>
      <Audience />
      <Steps />
      <AboutBand />
      <FaqSection id="faqs" title={homeContent.faqTitle} items={generalFaqs} />
      <ClosingSection />
    </FileRoute>
  );
}
