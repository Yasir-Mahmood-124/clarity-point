import type { Metadata } from "next";

import { LegalLayout } from "@/components/legal/LegalLayout/LegalLayout";
import { routes } from "@/config/routes";
import { privacyPolicy as page, legalDescription } from "@/content/legal";

export const metadata: Metadata = {
  title: page.title,
  description: legalDescription(page),
  alternates: { canonical: routes.privacy },
};

export default function Page() {
  return <LegalLayout page={page} href={routes.privacy} />;
}
