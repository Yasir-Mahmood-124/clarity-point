"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

import type { EnquiryMode, EnquiryService } from "@/config/routes";
import { isMode, isService } from "@/lib/enquiry/schema";

/**
 * Reads ?mode= and ?service= from links such as "Get a written quote" on a
 * service page, and applies them to the form. Renders nothing; it sits in its
 * own Suspense boundary so the rest of the page can be prerendered.
 */
export function EnquiryPrefill({ onPrefill }: { onPrefill: (mode: EnquiryMode, service?: EnquiryService) => void }) {
  const params = useSearchParams();
  const mode = params.get("mode");
  const service = params.get("service");

  useEffect(() => {
    if (isMode(mode)) onPrefill(mode, isService(service) ? service : undefined);
  }, [mode, service, onPrefill]);

  return null;
}
