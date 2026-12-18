import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { cx } from "@/lib/cx";

import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "secondaryOnTint" | "light" | "outlineLight";
export type ButtonSize = "default" | "compact";

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
}

export function buttonClassName({ variant = "primary", size = "default", block }: StyleProps, className?: string) {
  return cx(styles.button, styles[variant], size === "compact" && styles.compact, block && styles.block, className);
}

type ButtonLinkProps = StyleProps & ComponentPropsWithoutRef<typeof Link>;

/** A link styled as a button. Uses next/link for internal navigation. */
export function ButtonLink({ variant, size, block, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClassName({ variant, size, block }, className)} {...props} />;
}

type ButtonProps = StyleProps & ComponentPropsWithoutRef<"button">;

export function Button({ variant, size, block, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClassName({ variant, size, block }, className)} {...props} />;
}
