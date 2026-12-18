import Link from "next/link";

import { WhatsAppTrigger } from "@/components/help/WhatsAppTrigger";
import { BrandLogo } from "@/components/ui/BrandLogo/BrandLogo";
import { Container } from "@/components/ui/Container/Container";
import { routes, legalNav } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { additionalServices, categoryHref } from "@/content/catalogue";
import { services } from "@/content/services";

import styles from "./SiteFooter.module.css";

const companyLinks = [
  { label: "About Us", href: routes.about },
  { label: "How It Works", href: routes.howItWorks },
  { label: "FAQs", href: routes.homeFaqs },
  { label: "Contact Us", href: routes.contact },
];

const columns = [
  {
    title: "Services",
    links: [
      ...services.map((service) => ({ label: service.name, href: service.href })),
      ...additionalServices.map((category) => ({ label: category.name, href: categoryHref(category) })),
    ],
  },
  { title: "Company", links: companyLinks },
  { title: "Legal", links: legalNav },
];

export function SiteFooter() {
  const { contact, licence, legalName, legalNameArabic } = siteConfig;

  return (
    <footer className={styles.footer} data-surface="inverse">
      <Container variant="chrome" className={styles.inner}>
        <div className={styles.reach}>
          <a href={contact.phone.href}>
            <span>Call our Dubai team</span>
            <b>{contact.phone.display}</b>
          </a>
          <WhatsAppTrigger>
            <span>Chat on WhatsApp</span>
            <b>{contact.whatsapp.display}</b>
          </WhatsAppTrigger>
          <a href={contact.email.href}>
            <span>Email us</span>
            <b>{contact.email.display}</b>
          </a>
          <div>
            <span>Office address</span>
            <b>{siteConfig.office.area}</b>
          </div>
        </div>

        <div className={styles.columns}>
          <div>
            <BrandLogo variant="full" onInverse className={styles.logo} />
            <p className={styles.tagline}>{siteConfig.tagline}</p>
            <p className={styles.about}>{siteConfig.description}</p>
            <div className={styles.social}>
              {siteConfig.social.map((item) => (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-labelledby={`footer-${column.title.toLowerCase()}`}>
              <h2 id={`footer-${column.title.toLowerCase()}`} className={styles.title}>
                {column.title}
              </h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

      </Container>

      {/* Registration details sit here, not up front, at the client's request */}
      <div className={styles.legal}>
        <Container variant="chrome" className={styles.legalInner}>
          <p className={styles.copyright}>
            © {siteConfig.copyrightYear} {legalName} All rights reserved.
          </p>
          <p className={styles.registration}>
            <span>Trade Licence {licence.tradeLicence}</span>
            <span>DUL {licence.dul}</span>
          </p>
          <p>
            <bdi className={styles.arabicName} lang="ar" dir="rtl">
              {legalNameArabic}
            </bdi>
          </p>
        </Container>
      </div>
    </footer>
  );
}
