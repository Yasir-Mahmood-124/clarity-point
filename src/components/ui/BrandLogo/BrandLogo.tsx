import Image from "next/image";

import { brandImages } from "@/content/images";
import { cx } from "@/lib/cx";

import styles from "./BrandLogo.module.css";

interface BrandLogoProps {
  /** Sizing for the image; applies to both versions. */
  className?: string;
  /** Rendered width, for the responsive image candidates. */
  sizes: string;
}

/**
 * The Clarity Point logo for the page background: the navy wordmark in the
 * light theme, the white wordmark in the dark theme. CSS shows the one that
 * matches <html data-theme>. Both load lazily, so the browser only fetches
 * the visible one (the logo is not the page's largest content).
 */
export function BrandLogo({ className, sizes }: BrandLogoProps) {
  return (
    <>
      <Image
        src={brandImages.logo.src}
        alt={brandImages.logo.alt}
        sizes={sizes}
        className={cx(styles.forLight, className)}
      />
      <Image
        src={brandImages.logoOnDark.src}
        alt={brandImages.logoOnDark.alt}
        sizes={sizes}
        className={cx(styles.forDark, className)}
      />
    </>
  );
}
