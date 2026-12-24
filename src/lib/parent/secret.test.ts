import { describe, expect, it } from "vitest";
import { hashSecret, verifySecret } from "./secret";
import { issueUnlock, readUnlock } from "./unlock";

describe("secrets", () => {
  it("accepts only the secret that was hashed, and salts each hash", async () => {
    const stored = await hashSecret("1234");
    expect(stored).not.toContain("1234");
    expect(await verifySecret("1234", stored)).toBe(true);
    expect(await verifySecret("1235", stored)).toBe(false);
    expect(await hashSecret("1234")).not.toBe(stored);
  });

  it("never matches a placeholder hash", async () => {
    expect(await verifySecret("!", "!")).toBe(false);
  });
});

describe("parent unlock token", () => {
  const key = "test-key";
  const token = issueUnlock("p1", 1_000_000, key);

  it("opens the area for that parent for five minutes", () => {
    expect(readUnlock(token, "p1", 1_000_000 + 299_000, key)).toBe(true);
    expect(readUnlock(token, "p1", 1_000_000 + 301_000, key)).toBe(false);
  });

  it("rejects another parent, another key or an edited expiry", () => {
    expect(readUnlock(token, "p2", 1_000_000, key)).toBe(false);
    expect(readUnlock(token, "p1", 1_000_000, "other")).toBe(false);
    expect(readUnlock(token.replace(/^\d+/, "9999999999999"), "p1", 1_000_000, key)).toBe(false);
    expect(readUnlock(undefined, "p1", 1_000_000, key)).toBe(false);
  });
});
