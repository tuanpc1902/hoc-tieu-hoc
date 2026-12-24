import { describe, expect, it } from "vitest";
import { badgeFor, lessonStates, localDate, streak } from "./rules";

const done = (lessonId: string) => ({ lessonId, status: "completed", nextExerciseIndex: 0 });
const half = (lessonId: string) => ({ lessonId, status: "in-progress", nextExerciseIndex: 2 });

describe("lessonStates", () => {
  const topic = ["a", "b", "c"];

  it("opens only the first lesson of a topic at the start", () => {
    expect(lessonStates(topic, [])).toEqual(["open", "locked", "locked"]);
  });

  it("opens the next lesson once the one before is completed", () => {
    expect(lessonStates(topic, [done("a")])).toEqual(["done", "open", "locked"]);
  });

  it("marks a half-finished lesson", () => {
    expect(lessonStates(topic, [done("a"), half("b")])).toEqual(["done", "started", "locked"]);
  });

  it("keeps a completed lesson done while it is being revised", () => {
    const revising = { lessonId: "a", status: "completed", nextExerciseIndex: 3 };
    expect(lessonStates(topic, [revising])).toEqual(["done", "open", "locked"]);
  });
});

describe("streak", () => {
  it("counts consecutive days up to today", () => {
    expect(streak(["2026-12-22", "2026-12-23", "2026-12-24"], "2026-12-24")).toBe(3);
  });

  it("is not lost before today's study", () => {
    expect(streak(["2026-12-22", "2026-12-23"], "2026-12-24")).toBe(2);
  });

  it("starts again after a missed day", () => {
    expect(streak(["2026-12-20", "2026-12-24"], "2026-12-24")).toBe(1);
    expect(streak(["2026-12-20"], "2026-12-24")).toBe(0);
  });

  it("crosses a month boundary", () => {
    expect(streak(["2026-11-30", "2026-12-01"], "2026-12-01")).toBe(2);
  });
});

describe("badgeFor", () => {
  it("awards a badge at every fifth star", () => {
    expect([4, 5, 6, 10].map(badgeFor)).toEqual([null, "stars-5", null, "stars-10"]);
  });
});

describe("localDate", () => {
  it("uses the day in Vietnam, not UTC", () => {
    expect(localDate(new Date("2026-12-23T18:00:00Z"))).toBe("2026-12-24");
  });
});
