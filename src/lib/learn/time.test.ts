import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { testDb } from "../test-db";
import { grantMinutes, mayAnswer, secondsLeft, tick } from "./time";

const store = testDb();
const db = store.db;
const start = new Date("2026-12-24T03:00:00Z");
const at = (seconds: number) => new Date(start.getTime() + seconds * 1000);
let child: { id: string; dailyMinutes: number };

beforeEach(async () => {
  await db.parent.deleteMany();
  const parent = await db.parent.create({
    data: { email: "t@example.invalid", passwordHash: "!", pinHash: "!" },
  });
  child = await db.child.create({
    data: { parentId: parent.id, nickname: "Bi", grade: 1, avatar: "math", dailyMinutes: 1 },
  });
});
afterAll(store.close);

const useUp = async () => {
  await tick(db, child.id, at(0));
  await tick(db, child.id, at(30));
};

describe("daily time", () => {
  it("counts one tick per half minute, however many arrive", async () => {
    await Promise.all([tick(db, child.id, at(0)), tick(db, child.id, at(0))]);
    await tick(db, child.id, at(5));
    expect(await secondsLeft(db, child, at(5))).toBe(30);
    await tick(db, child.id, at(30));
    expect(await secondsLeft(db, child, at(30))).toBe(0);
  });

  it("starts fresh on the next day in Vietnam", async () => {
    await useUp();
    expect(await secondsLeft(db, child, new Date("2026-12-24T17:00:00Z"))).toBe(60);
  });

  it("lets only the question in hand be finished once time is up", async () => {
    expect(await mayAnswer(db, child, "q1", at(0))).toBe(true);
    await useUp();
    expect(await mayAnswer(db, child, "q2", at(31))).toBe(true);
    expect(await mayAnswer(db, child, "q2", at(32))).toBe(true);
    expect(await mayAnswer(db, child, "q3", at(33))).toBe(false);
  });

  it("adds time for today only, and offers a new last question afterwards", async () => {
    await useUp();
    await mayAnswer(db, child, "q1", at(31));
    await grantMinutes(db, child.id, 10, at(40));
    expect(await secondsLeft(db, child, at(40))).toBe(600);
    expect(await mayAnswer(db, child, "q9", at(41))).toBe(true);
    expect(await secondsLeft(db, child, new Date("2026-12-25T03:00:00Z"))).toBe(60);
  });
});
