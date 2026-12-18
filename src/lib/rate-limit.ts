import "server-only";

/**
 * A small fixed-window rate limiter kept in server memory. It is a first
 * line of defence against a script flooding the form: on serverless hosts
 * each instance keeps its own count, so it is best-effort, not a guarantee.
 * Resend's own limits and the honeypot field back it up.
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return function allow(key: string, now = Date.now()): boolean {
    // Drop expired entries now and then so the map cannot grow without bound
    if (hits.size > 5_000) {
      for (const [entryKey, entry] of hits) if (entry.resetAt <= now) hits.delete(entryKey);
    }

    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    entry.count += 1;
    return entry.count <= limit;
  };
}
