import Image from "next/image";
import Link from "next/link";

import { routes } from "@/config/routes";
import { brandImages } from "@/content/images";

import { HeaderNavigation } from "./HeaderNavigation";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const logo = (
    <Link className={styles.logo} href={routes.home} aria-label="Clarity Point, home">
      <Image
        src={brandImages.logo.src}
        alt={brandImages.logo.alt}
        className={styles.logoImage}
        sizes="153px"
        loading="eager"
      />
    </Link>
  );

  return (
    <header className={styles.header}>
      <HeaderNavigation logo={logo} />
    </header>
  );
}
