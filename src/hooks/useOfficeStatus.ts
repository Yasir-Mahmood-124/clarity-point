"use client";

import { useSyncExternalStore } from "react";

import { officeStatus, type OfficeStatus } from "@/lib/office-hours";

const REFRESH_MS = 30_000;

const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, REFRESH_MS);
  return () => window.clearInterval(timer);
};

// Changes once a minute, so the snapshot stays stable between renders
const currentMinute = () => Math.floor(Date.now() / 60_000);

/**
 * Whether the Dubai team is working now. Read from the visitor's clock after
 * hydration only, so server and client markup always match.
 */
export function useOfficeStatus(): OfficeStatus | null {
  const minute = useSyncExternalStore(subscribe, currentMinute, () => null);
  return minute === null ? null : officeStatus(new Date(minute * 60_000));
}
