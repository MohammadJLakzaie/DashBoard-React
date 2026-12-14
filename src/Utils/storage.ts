/**
 * Small, safe wrappers around localStorage.
 *
 * Every read/write is wrapped in try/catch so a full storage quota or a
 * disabled storage API can never crash the app.
 */

const hasWindow = typeof window !== "undefined";

export function readStorage<T>(key: string, fallback: T): T {
  if (!hasWindow) return fallback;

  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (!hasWindow) return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable (private mode, quota, permissions).
    // Persistence is a nice-to-have, so we silently ignore failures.
  }
}

export function removeStorage(key: string): void {
  if (!hasWindow) return;

  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage failures.
  }
}
