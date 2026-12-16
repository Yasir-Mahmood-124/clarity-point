import Image from "next/image";
import Link from "next/link";

import { WhatsAppTrigger } from "@/components/help/WhatsAppTrigger";
import { Container } from "@/components/ui/Container/Container";
import { routes, legalNav } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { additionalServices, categoryHref } from "@/content/catalogue";
import { verifyLicenceLabel } from "@/content/common";
import { brandImages } from "@/content/images";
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
  const { contact, licence, legalName } = siteConfig;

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
            <Image className={styles.logo} src={brandImages.logoOnDark.src} alt={siteConfig.name} sizes="180px" />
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

        <div className={styles.legal}>
          <span>
            {legalName} · Trade Licence {licence.tradeLicence} · DUL {licence.dul}
            <i className={styles.separator}> · </i>
            <a href={licence.verifyUrl}>{verifyLicenceLabel}</a>
          </span>
          <span>
            © {siteConfig.copyrightYear} {legalName} All rights reserved.
          </span>
        </div>
      </Container>
    </footer>
  );
}
