import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { testDb } from "../test-db";
import { checkSecret, register, setPin } from "./accounts";
import { createChild, deleteChild, ownedChild, updateChild } from "./children";

const store = testDb();
const db = store.db;
const start = new Date("2026-12-24T03:00:00Z");
const later = new Date(start.getTime() + 61_000);
const input = { email: "A@Example.invalid ", password: "password-1", pin: "1234" };
const profile = { nickname: "Bi", grade: 1, avatar: "math", dailyMinutes: 20 };
let id: string;

beforeEach(async () => {
  await db.parent.deleteMany();
  id = (await register(db, input))!;
});
afterAll(store.close);

const pin = (value: string, now = start) => checkSecret(db, id, "pin", value, now);

describe("accounts", () => {
  it("stores the email in lower case, refuses a second account and no plain secrets", async () => {
    const parent = await db.parent.findUniqueOrThrow({ where: { id } });
    expect(parent.email).toBe("a@example.invalid");
    expect(JSON.stringify(parent)).not.toContain("password-1");
    expect(await register(db, { ...input, email: "a@example.invalid" })).toBeNull();
  });

  it("locks the PIN for a minute after five wrong tries", async () => {
    for (let i = 0; i < 5; i++) expect(await pin("0000")).toBe("wrong");
    expect(await pin("1234")).toBe("locked");
    expect(await pin("1234", later)).toBe("ok");
  });

  it("checks at most five guesses when many arrive together", async () => {
    const results = await Promise.all(Array.from({ length: 20 }, () => pin("0000")));
    expect(results.filter((r) => r === "wrong")).toHaveLength(5);
  });

  it("keeps the password count apart from the PIN count", async () => {
    for (let i = 0; i < 5; i++) await pin("0000");
    expect(await checkSecret(db, id, "password", "password-1", start)).toBe("ok");
  });

  it("replaces the PIN and lifts the lock", async () => {
    for (let i = 0; i < 5; i++) await pin("0000");
    await setPin(db, id, "9999");
    expect(await pin("9999")).toBe("ok");
  });
});

describe("children", () => {
  it("lets a parent reach only their own child", async () => {
    const other = (await register(db, { ...input, email: "b@example.invalid" }))!;
    const child = await createChild(db, id, profile);
    expect(await ownedChild(db, id, child.id)).toMatchObject({ nickname: "Bi" });
    expect(await ownedChild(db, other, child.id)).toBeNull();
    await expect(updateChild(db, other, child.id, profile)).rejects.toThrow("Unknown profile");
    await expect(deleteChild(db, other, child.id)).rejects.toThrow("Unknown profile");
  });

  it("removes everything recorded about a deleted child", async () => {
    const child = await createChild(db, id, profile);
    await db.reward.create({ data: { childId: child.id, type: "star", key: "x" } });
    await db.dailyUsage.create({ data: { childId: child.id, localDate: "2026-12-24" } });
    await deleteChild(db, id, child.id);
    expect([await db.reward.count(), await db.dailyUsage.count()]).toEqual([0, 0]);
  });
});
