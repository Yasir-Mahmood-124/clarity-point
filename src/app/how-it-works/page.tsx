import type { Metadata } from "next";

import { FileRoute } from "@/components/file-route/FileRoute";
import { ExampleCase } from "@/components/how/ExampleCase/ExampleCase";
import { Journey } from "@/components/how/Journey/Journey";
import { QuoteTable } from "@/components/how/QuoteTable/QuoteTable";
import { LeadHero } from "@/components/page/LeadHero/LeadHero";
import { PageSection } from "@/components/page/PageSection/PageSection";
import { ClosingSection } from "@/components/sections/ClosingSection/ClosingSection";
import { routes } from "@/config/routes";
import { howContent as content } from "@/content/how";

import styles from "./how.module.css";

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  alternates: { canonical: routes.howItWorks },
};

export default function HowItWorksPage() {
  return (
    <FileRoute variant="page">
      <LeadHero title={content.hero.title} lead={content.hero.lead} />
      <Journey stages={content.stages} />
      <ExampleCase />
      <PageSection
        title={content.quote.title}
        layout="split"
        aside={<p className={styles.note}>{content.quote.note}</p>}
      >
        <QuoteTable columns={content.quote.columns} rows={content.quote.rows} />
      </PageSection>
      <ClosingSection
        variant="page"
        title={content.closing.title}
        text={content.closing.text}
        ctas={content.closing.ctas}
      />
    </FileRoute>
  );
}
