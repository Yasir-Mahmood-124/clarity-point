import { ArrowLink } from "@/components/ui/ArrowLink/ArrowLink";
import { CategoryIcon } from "@/components/ui/CategoryIcon/CategoryIcon";
import { Photo } from "@/components/ui/Photo/Photo";
import { TickList } from "@/components/ui/TickList/TickList";
import { categoryEnquiryHref, serviceCategories, type ServiceCategory } from "@/content/catalogue";
import { getService } from "@/content/services";
import { servicesPageContent } from "@/content/services-page";

import styles from "./ServiceCatalogue.module.css";

/** Where a category card leads: its detailed page, or a prefilled quote request. */
function categoryLink(category: ServiceCategory) {
  if (category.page) {
    const service = getService(category.page);
    return { href: service.href, label: service.card.linkLabel };
  }
  return { href: categoryEnquiryHref(category), label: servicesPageContent.catalogue.enquiryLabel };
}

/**
 * Every service from the company profile, one photo card per category.
 * Each card is an anchor target (/services#<category id>) and the whole card
 * is clickable through its link.
 */
export function ServiceCatalogue({ lead }: { lead?: string }) {
  return (
    <>
      {lead && <p className={styles.lead}>{lead}</p>}
      <div className={styles.grid}>
        {serviceCategories.map((category) => {
          const link = categoryLink(category);
          const headingId = `category-${category.id}`;
          return (
            <article key={category.id} id={category.id} className={styles.card} aria-labelledby={headingId}>
              <div className={styles.media}>
                <Photo
                  photo={category.image.key}
                  position={category.image.position}
                  className={styles.photo}
                  imageClassName={styles.image}
                  sizes="(max-width: 699px) 100vw, (max-width: 1239px) 50vw, 580px"
                />
                <span className={styles.icon}>
                  <CategoryIcon name={category.icon} />
                </span>
              </div>
              <h3 id={headingId} className={styles.name}>
                {category.name}
              </h3>
              <TickList items={category.items} size="compact" className={styles.items} />
              <ArrowLink href={link.href} className={styles.link} stretched>
                {link.label}
                <span className="visually-hidden">: {category.name}</span>
              </ArrowLink>
            </article>
          );
        })}
      </div>
    </>
  );
}
