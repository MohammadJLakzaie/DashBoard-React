/**
 * Generate a unique id without relying on `crypto.randomUUID`.
 *
 * `crypto.randomUUID()` only exists in secure contexts (HTTPS or localhost).
 * On a plain HTTP deployment it can be undefined, so we fall back to a
 * timestamp + random string.
 */
export function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
