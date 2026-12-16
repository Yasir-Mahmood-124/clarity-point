import type { Metadata } from "next";

import { CtaButton } from "@/components/help/CtaButton";
import { FileRoute } from "@/components/file-route/FileRoute";
import { InverseBand } from "@/components/page/InverseBand/InverseBand";
import { PageHero } from "@/components/page/PageHero/PageHero";
import { PageSection } from "@/components/page/PageSection/PageSection";
import { Panel } from "@/components/page/Panel/Panel";
import { ClosingSection } from "@/components/sections/ClosingSection/ClosingSection";
import { FaqSection } from "@/components/sections/FaqSection/FaqSection";
import { ButtonGroup } from "@/components/ui/ButtonGroup/ButtonGroup";
import { PointsList } from "@/components/ui/PointsList/PointsList";
import { routes } from "@/config/routes";
import { categoryForService } from "@/content/catalogue";
import type { Service } from "@/content/services";
import { heroCtaMarker } from "@/lib/file-route/markers";

import { CategoryServices } from "../CategoryServices/CategoryServices";
import { OtherServices } from "../OtherServices/OtherServices";
import { RowsList } from "../RowsList/RowsList";
import { ServiceDocsSection } from "../ServiceDocsSection/ServiceDocsSection";
import styles from "./ServicePage.module.css";

/** Per-page metadata for a service page. */
export function serviceMetadata(service: Service): Metadata {
  return {
    title: service.page.metaTitle,
    description: service.page.metaDescription,
    alternates: { canonical: service.href },
  };
}

/** One template for every service page; the content decides the details. */
export function ServicePage({ service }: { service: Service }) {
  const { page } = service;
  const ctas = [page.primaryCta, page.secondaryCta];
  const category = categoryForService(service.id);

  return (
    <FileRoute variant="page">
      <PageHero
        title={page.title}
        lead={page.lead}
        image={page.image}
        breadcrumb={[
          { label: "Home", href: routes.home },
          { label: "Services", href: routes.services },
          { label: service.name },
        ]}
        actions={
          <ButtonGroup {...heroCtaMarker}>
            {ctas.map((cta, index) => (
              <CtaButton key={cta.label} cta={cta} variant={index === 0 ? "primary" : "secondary"} />
            ))}
          </ButtonGroup>
        }
      />

      <PageSection title="Who is this for?" layout="split" aside={<RowsList items={page.whoFor} />}>
        <Panel title="What we do">
          <PointsList items={page.whatWeDo} />
        </Panel>
      </PageSection>

      {category && <CategoryServices category={category} />}

      <InverseBand align="start" aside={<h2>What you decide</h2>}>
        <p className={styles.decide}>{page.youDecide}</p>
      </InverseBand>

      <ServiceDocsSection docs={page.docs} />

      <FaqSection title={page.faqTitle} items={page.faqs} withStation />

      <OtherServices current={service.id} />

      <ClosingSection variant="page" ctas={ctas} />
    </FileRoute>
  );
}
