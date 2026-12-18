import "server-only";

/** Highest numbered fallback read, e.g. RESEND_API_KEY_10. */
const MAX_NUMBERED = 10;

/**
 * Reads a key and its numbered fallbacks in order: NAME, NAME_2, NAME_3 ...
 * Blank values and repeats are skipped.
 */
export function numberedEnv(name: string): string[] {
  const names = [name, ...Array.from({ length: MAX_NUMBERED - 1 }, (_, i) => `${name}_${i + 2}`)];
  const values = names.map((n) => process.env[n]?.trim()).filter((value): value is string => Boolean(value));
  return [...new Set(values)];
}
