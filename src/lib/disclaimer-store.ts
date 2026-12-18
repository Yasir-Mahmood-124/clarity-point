/**
 * Whether the visitor has accepted the site disclaimer notice. The answer is
 * kept in localStorage under a versioned value: change DISCLAIMER_VERSION
 * when the disclaimer text changes and every visitor sees the notice again.
 * Client-only.
 */
export const DISCLAIMER_STORAGE_KEY = "clarity-point-disclaimer";
export const DISCLAIMER_VERSION = "2026-12";

/** Fired on window when this tab records an acceptance. */
const CHANGE_EVENT = "clarity-point:disclaimerchange";

/** Used when storage is unavailable (privacy modes): remembered for this visit only. */
let acceptedThisVisit = false;

export function readDisclaimerAccepted(): boolean {
  if (acceptedThisVisit) return true;
  try {
    return localStorage.getItem(DISCLAIMER_STORAGE_KEY) === DISCLAIMER_VERSION;
  } catch {
    return false;
  }
}

export function acceptDisclaimer() {
  acceptedThisVisit = true;
  try {
    localStorage.setItem(DISCLAIMER_STORAGE_KEY, DISCLAIMER_VERSION);
  } catch {
    // Not saved; the notice stays closed for this visit
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Notifies on acceptance in this tab and in other open tabs. */
export function subscribeToDisclaimer(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === DISCLAIMER_STORAGE_KEY) onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}
