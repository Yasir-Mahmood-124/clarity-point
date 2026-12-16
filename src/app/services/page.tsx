import type { Metadata } from "next";

import { FileRoute } from "@/components/file-route/FileRoute";
import { LeadHero } from "@/components/page/LeadHero/LeadHero";
import { PageSection } from "@/components/page/PageSection/PageSection";
import { ClosingSection } from "@/components/sections/ClosingSection/ClosingSection";
import { ServiceOverviewCards } from "@/components/services/ServiceOverviewCards/ServiceOverviewCards";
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
      <PageSection title={content.listTitle}>
        <ServiceOverviewCards />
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
