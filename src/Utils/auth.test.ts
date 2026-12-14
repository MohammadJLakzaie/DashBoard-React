import { describe, expect, it } from "vitest";
import { hashPassword } from "./auth";

describe("hashPassword", () => {
  it("is deterministic for the same password and salt", async () => {
    const first = await hashPassword("secret", "salt-1");
    const second = await hashPassword("secret", "salt-1");
    expect(first).toBe(second);
  });

  it("changes when the salt changes", async () => {
    const first = await hashPassword("secret", "salt-1");
    const second = await hashPassword("secret", "salt-2");
    expect(first).not.toBe(second);
  });

  it("changes when the password changes", async () => {
    const first = await hashPassword("secret", "salt-1");
    const second = await hashPassword("other", "salt-1");
    expect(first).not.toBe(second);
  });

  it("returns a hexadecimal string", async () => {
    const hash = await hashPassword("secret", "salt-1");
    expect(hash).toMatch(/^[0-9a-f]+$/);
  });
});
