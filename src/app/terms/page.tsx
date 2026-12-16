import type { Metadata } from "next";

import { LegalLayout } from "@/components/legal/LegalLayout/LegalLayout";
import { routes } from "@/config/routes";
import { termsOfService as page, legalDescription } from "@/content/legal";

export const metadata: Metadata = {
  title: page.title,
  description: legalDescription(page),
  alternates: { canonical: routes.terms },
};

export default function Page() {
  return <LegalLayout page={page} href={routes.terms} />;
}
