"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

import { ButtonLink } from "@/components/ui/Button/Button";
import { Container } from "@/components/ui/Container/Container";
import { mainNav } from "@/config/routes";
import { primaryCtas } from "@/content/common";
import { cx } from "@/lib/cx";
import { currentState } from "@/lib/navigation";

import { ThemeSwitcher } from "../ThemeSwitcher/ThemeSwitcher";
import styles from "./SiteHeader.module.css";

interface HeaderNavigationProps {
  logo: React.ReactNode;
}

/** Desktop navigation, theme switcher, quote button and the mobile menu. */
export function HeaderNavigation({ logo }: HeaderNavigationProps) {
  const pathname = usePathname();
  const menuId = useId();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  // Close the menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <Container variant="chrome" className={styles.bar}>
        {logo}
        <nav className={styles.nav} aria-label="Main">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.navLink}
              aria-current={currentState(pathname, item.href)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <ThemeSwitcher variant="compact" className={styles.theme} />
        <ButtonLink href={primaryCtas.quote.href} variant="secondary" size="compact" className={styles.quote}>
          {primaryCtas.quote.label}
        </ButtonLink>
        <button
          type="button"
          className={styles.burger}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <i className={styles.burgerIcon} aria-hidden="true" />
          Menu
        </button>
      </Container>

      <nav id={menuId} className={cx(styles.menu, menuOpen && styles.menuOpen)} aria-label="Mobile">
        {mainNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={styles.menuLink}
            aria-current={currentState(pathname, item.href)}
            onNavigate={closeMenu}
          >
            {item.label}
          </Link>
        ))}
        <ThemeSwitcher variant="full" className={styles.menuTheme} />
        <ButtonLink href={primaryCtas.quote.href} className={styles.menuCta} onNavigate={closeMenu}>
          {primaryCtas.quote.label}
        </ButtonLink>
      </nav>
    </>
  );
}
