import type { Metadata } from "next";

import { CompanyOverview } from "@/components/about/CompanyOverview/CompanyOverview";
import { ExperienceStat } from "@/components/about/ExperienceStat/ExperienceStat";
import { FounderCard } from "@/components/about/FounderCard/FounderCard";
import { LicenceDetails } from "@/components/about/LicenceDetails/LicenceDetails";
import { MissionStatement } from "@/components/about/MissionStatement/MissionStatement";
import { ReasonsGrid } from "@/components/about/ReasonsGrid/ReasonsGrid";
import { ValuesList } from "@/components/about/ValuesList/ValuesList";
import { FileRoute } from "@/components/file-route/FileRoute";
import { BigText } from "@/components/page/BigText/BigText";
import { InverseBand } from "@/components/page/InverseBand/InverseBand";
import { MediaSplit } from "@/components/page/MediaSplit/MediaSplit";
import { PageHero } from "@/components/page/PageHero/PageHero";
import { PageSection } from "@/components/page/PageSection/PageSection";
import { Panel, PanelColumns } from "@/components/page/Panel/Panel";
import { ClosingSection } from "@/components/sections/ClosingSection/ClosingSection";
import { PartnersList } from "@/components/sections/PartnersList/PartnersList";
import { buttonClassName } from "@/components/ui/Button/Button";
import { Photo } from "@/components/ui/Photo/Photo";
import { PointsList } from "@/components/ui/PointsList/PointsList";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { aboutContent as content } from "@/content/about";
import { primaryCtas, verifyLicenceLabel } from "@/content/common";
import { partnersContent } from "@/content/partners";

import styles from "./about.module.css";

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  alternates: { canonical: routes.about },
};

export default function AboutPage() {
  return (
    <FileRoute variant="page">
      <PageHero title={content.hero.title} lead={content.hero.lead} image={content.hero.image} />

      <PageSection
        title={content.overview.title}
        layout="split"
        aside={
          <ExperienceStat
            value={content.overview.stat.value}
            label={content.overview.stat.label}
            tagline={content.overview.tagline}
          />
        }
      >
        <CompanyOverview text={content.overview.text} clientele={content.overview.clientele} />
      </PageSection>

      <PageSection title={content.story.title} layout="split">
        <BigText>{content.story.text}</BigText>
      </PageSection>

      <PageSection title={content.mission.title}>
        <MissionStatement text={content.mission.text} aim={content.mission.aim} />
      </PageSection>

      <PageSection title={content.scope.title}>
        <Panel className={styles.scope}>
          <PanelColumns
            columns={[
              { title: content.scope.weDo.title, content: <PointsList items={content.scope.weDo.items} /> },
              {
                title: content.scope.weDoNot.title,
                content: <PointsList items={content.scope.weDoNot.items} excluded />,
              },
            ]}
          />
        </Panel>
      </PageSection>

      <PageSection title={content.values.title}>
        <ValuesList items={content.values.items} />
      </PageSection>

      <PageSection title={content.reasons.title}>
        <ReasonsGrid items={content.reasons.items} />
      </PageSection>

      <InverseBand
        aside={
          <>
            <h2>{content.licence.title}</h2>
            <a className={buttonClassName({ variant: "light" }, styles.verify)} href={siteConfig.licence.verifyUrl}>
              {verifyLicenceLabel}
            </a>
          </>
        }
      >
        <LicenceDetails />
      </InverseBand>

      <PageSection title={content.team.title} spacedTop>
        <FounderCard founder={content.team.founder} />
      </PageSection>

      <PageSection title={partnersContent.title}>
        <PartnersList />
      </PageSection>

      <MediaSplit
        media={
          <Photo
            photo={content.office.image.key}
            position={content.office.image.position}
            className={styles.officePhoto}
            sizes="(max-width: 1023px) 100vw, 440px"
          />
        }
      >
        <h2>{content.office.title}</h2>
        <BigText tone="muted">{content.office.text}</BigText>
      </MediaSplit>

      <ClosingSection variant="page" title={content.closing.title} text={null} ctas={[primaryCtas.consult]} />
    </FileRoute>
  );
}
