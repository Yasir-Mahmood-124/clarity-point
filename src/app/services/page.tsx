import type { Metadata } from "next";

import { FileRoute } from "@/components/file-route/FileRoute";
import { LeadHero } from "@/components/page/LeadHero/LeadHero";
import { PageSection } from "@/components/page/PageSection/PageSection";
import { ClosingSection } from "@/components/sections/ClosingSection/ClosingSection";
import { ServiceCatalogue } from "@/components/services/ServiceCatalogue/ServiceCatalogue";
import { routes } from "@/config/routes";
import { servicesPageContent as content } from "@/content/services-page";

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  alternates: { canonical: routes.services },
};

export default function ServicesPage() {
  return (
    <FileRoute variant="page">
      <LeadHero title={content.hero.title} lead={content.hero.lead} />
      <PageSection id={content.catalogue.id} title={content.catalogue.title}>
        <ServiceCatalogue lead={content.catalogue.lead} />
      </PageSection>
      <ClosingSection
        variant="page"
        title={content.closing.title}
        text={content.closing.text}
        ctas={[content.closing.cta]}
      />
    </FileRoute>
  );
}
