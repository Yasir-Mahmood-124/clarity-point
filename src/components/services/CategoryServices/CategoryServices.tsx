import { PageSection } from "@/components/page/PageSection/PageSection";
import { ArrowLink } from "@/components/ui/ArrowLink/ArrowLink";
import { CategoryIcon } from "@/components/ui/CategoryIcon/CategoryIcon";
import { TickList } from "@/components/ui/TickList/TickList";
import { routes } from "@/config/routes";
import type { ServiceCategory } from "@/content/catalogue";
import { servicesPageContent } from "@/content/services-page";

import styles from "./CategoryServices.module.css";

/** The company profile's services in this page's category. */
export function CategoryServices({ category }: { category: ServiceCategory }) {
  return (
    <PageSection
      title={category.name}
      layout="split"
      aside={
        <ArrowLink href={routes.allServices} className={styles.all}>
          {servicesPageContent.catalogue.allLabel}
        </ArrowLink>
      }
    >
      <div className={styles.card}>
        <span className={styles.icon}>
          <CategoryIcon name={category.icon} />
        </span>
        <TickList items={category.items} />
      </div>
    </PageSection>
  );
}
