import { ButtonLink, type ButtonVariant } from "@/components/ui/Button/Button";
import type { CtaLink } from "@/content/services";

import { WhatsAppButton } from "./WhatsAppButton";

interface CtaButtonProps {
  cta: CtaLink;
  variant?: ButtonVariant;
  className?: string;
}

/** A call to action from content: a page link, or a button that opens WhatsApp. */
export function CtaButton({ cta, variant = "primary", className }: CtaButtonProps) {
  if ("href" in cta) {
    return (
      <ButtonLink href={cta.href} variant={variant} className={className}>
        {cta.label}
      </ButtonLink>
    );
  }
  return (
    <WhatsAppButton variant={variant} className={className}>
      {cta.label}
    </WhatsAppButton>
  );
}
