"use client";

import { useCallback, useRef, useState, useTransition } from "react";

import type { EnquiryMode, EnquiryService } from "@/config/routes";
import {
  FIELD_ORDER,
  emptyEnquiry,
  enquiryProgress,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryValues,
} from "@/lib/enquiry/schema";
import { sendEnquiry } from "@/lib/enquiry/client";
import { HONEYPOT_FIELD } from "@/lib/enquiry/result";

export type EnquiryStatus = "editing" | "sending" | "failed" | "sent";

/**
 * State for the enquiry desk: values, errors shown after a submit attempt,
 * progress for the file line, and sending to the contact API.
 */
export function useEnquiryForm(formRef: React.RefObject<HTMLFormElement | null>) {
  const [values, setValues] = useState<EnquiryValues>(() => emptyEnquiry());
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<EnquiryStatus>("editing");
  const [isPending, startTransition] = useTransition();
  const sending = useRef(false);

  /** Sets a value and clears that field's error, as the visitor fixes it. */
  const update = useCallback(<K extends keyof EnquiryValues>(field: K, value: EnquiryValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field as EnquiryField];
      return next;
    });
  }, []);

  /** Applies a request type and service chosen on another page or the picker. */
  const prefill = useCallback((mode: EnquiryMode, service?: EnquiryService) => {
    setValues((current) => ({ ...current, mode, service: service ?? current.service }));
  }, []);

  const focusFirstError = (found: EnquiryErrors) => {
    const field = FIELD_ORDER.find((name) => found[name]);
    if (!field) return;
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[name="${field}"]`)?.focus());
  };

  const submit = () => {
    if (sending.current) return;
    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("editing");
      focusFirstError(found);
      return;
    }

    sending.current = true;
    setStatus("sending");
    startTransition(async () => {
      try {
        const honeypot = formRef.current?.querySelector<HTMLInputElement>(`[name="${HONEYPOT_FIELD}"]`)?.value ?? "";
        const result = await sendEnquiry(values, honeypot);
        if (result.status === "invalid") {
          setErrors(result.errors);
          setStatus("editing");
          focusFirstError(result.errors);
        } else {
          setStatus(result.status);
        }
      } finally {
        sending.current = false;
      }
    });
  };

  return {
    values,
    errors,
    status: isPending ? "sending" : status,
    progress: enquiryProgress(values),
    update,
    prefill,
    submit,
  };
}
