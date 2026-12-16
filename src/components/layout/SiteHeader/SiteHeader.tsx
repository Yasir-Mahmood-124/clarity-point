import Link from "next/link";

import { BrandLogo } from "@/components/ui/BrandLogo/BrandLogo";
import { routes } from "@/config/routes";

import { HeaderNavigation } from "./HeaderNavigation";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const logo = (
    <Link className={styles.logo} href={routes.home} aria-label="Clarity Point, home">
      <BrandLogo className={styles.logoImage} sizes="153px" />
    </Link>
  );

  return (
    <header className={styles.header}>
      <HeaderNavigation logo={logo} />
    </header>
  );
}
