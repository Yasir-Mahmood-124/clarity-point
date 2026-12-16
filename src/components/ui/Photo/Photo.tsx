import Image from "next/image";

import { photos, type PhotoKey } from "@/content/images";
import { cx } from "@/lib/cx";

import styles from "./Photo.module.css";

interface PhotoProps {
  photo: PhotoKey;
  /** CSS object-position for the crop. */
  position?: string;
  /** Responsive size hint for the image optimiser. */
  sizes: string;
  /** The pointed corner sits at the bottom end instead of the bottom start. */
  pointEnd?: boolean;
  /** Decorative photos get an empty alt text. */
  decorative?: boolean;
  /** Load early: only for the largest image above the fold. */
  preload?: boolean;
  className?: string;
  imageClassName?: string;
  as?: "div" | "span";
}

/**
 * A photo cropped to fill its frame. The frame's size comes from the
 * caller's className; the shape comes from the design tokens.
 */
export function Photo({
  photo,
  position,
  sizes,
  pointEnd,
  decorative,
  preload,
  className,
  imageClassName,
  as: Frame = "div",
}: PhotoProps) {
  const { src, alt } = photos[photo];
  return (
    <Frame className={cx(styles.frame, pointEnd && styles.pointEnd, className)}>
      <Image
        src={src}
        alt={decorative ? "" : alt}
        fill
        sizes={sizes}
        placeholder="blur"
        preload={preload}
        className={cx(styles.image, imageClassName)}
        style={position ? { objectPosition: position } : undefined}
      />
    </Frame>
  );
}
