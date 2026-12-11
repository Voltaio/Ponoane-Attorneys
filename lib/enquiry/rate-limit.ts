/**
 * A small per-sender limit: five enquiries an hour. It is held in memory, so
 * it applies per server process. That is enough to blunt casual abuse; a
 * shared store can replace it if the chosen host runs several instances.
 */
const WINDOW_MS = 60 * 60 * 1000;
const MAX = 5;
const hits = new Map<string, number[]>();

export function allow(sender: string, now = Date.now()): boolean {
  const recent = (hits.get(sender) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX) {
    hits.set(sender, recent);
    return false;
  }
  recent.push(now);
  hits.set(sender, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
  return true;
}
