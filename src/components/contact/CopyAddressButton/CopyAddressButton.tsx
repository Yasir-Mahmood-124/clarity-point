"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button/Button";

const COPIED_MS = 2200;

interface CopyAddressButtonProps {
  label: string;
  copiedLabel: string;
  /** The full text placed on the clipboard. */
  text: string;
  className?: string;
}

/** Copies the office address and confirms it for a moment, also to screen readers. */
export function CopyAddressButton({ label, copiedLabel, text, className }: CopyAddressButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), COPIED_MS);
    } catch {
      // Clipboard access refused: the address is on screen to copy by hand
    }
  };

  return (
    <Button variant="secondary" className={className} onClick={copy}>
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </Button>
  );
}
