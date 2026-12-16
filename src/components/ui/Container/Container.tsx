import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cx } from "@/lib/cx";

import styles from "./Container.module.css";

type ContainerVariant = "content" | "inverse" | "chrome" | "even";
type MobileGutter = "default" | "even" | "tight";

type ContainerProps<T extends ElementType> = {
  as?: T;
  /**
   * content: page content, with room on the start side for the file line.
   * inverse: content inside a navy band.
   * chrome: header and footer, even gutters on small screens.
   * even:   content with even gutters on small screens (legal pages).
   */
  variant?: ContainerVariant;
  /** Narrower gutters on phones, for wide blocks such as the enquiry form. */
  mobileGutter?: MobileGutter;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

const variantClass: Record<ContainerVariant, string | undefined> = {
  content: undefined,
  inverse: styles.inverse,
  chrome: styles.chrome,
  even: styles.even,
};

const mobileClass: Record<MobileGutter, string | undefined> = {
  default: undefined,
  even: styles.mobileEven,
  tight: styles.mobileTight,
};

export function Container<T extends ElementType = "div">({
  as,
  variant = "content",
  mobileGutter = "default",
  className,
  ...props
}: ContainerProps<T>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component
      className={cx(styles.container, variantClass[variant], mobileClass[mobileGutter], className)}
      {...props}
    />
  );
}
