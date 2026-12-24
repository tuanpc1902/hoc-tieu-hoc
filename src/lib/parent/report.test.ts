import { describe, expect, it } from "vitest";
import { needsReview, recentDays, studyMinutes } from "./report";

const row = (exerciseId: string, correct: boolean, needsReview = false) => ({
  exerciseId,
  correct,
  needsReview,
});

describe("needsReview", () => {
  it("lists a question the child had to be shown", () => {
    const rows = [row("a", false), row("a", false), row("a", false, true), row("a", true)];
    expect(needsReview(rows)).toEqual(["a"]);
  });

  it("clears it after a later answer that is right first time", () => {
    const rows = [row("a", false, true), row("a", true), row("a", true)];
    expect(needsReview(rows)).toEqual([]);
  });

  it("keeps it when the later right answer needed another try", () => {
    const rows = [row("a", false, true), row("a", true), row("a", false), row("a", true)];
    expect(needsReview(rows)).toEqual(["a"]);
  });
});

describe("study time", () => {
  it("covers the last seven days, ending today", () => {
    const days = recentDays("2026-12-24");
    expect([days.length, days[0], days[6]]).toEqual([7, "2026-12-18", "2026-12-24"]);
  });

  it("adds up whole minutes on those days only", () => {
    const usage = [
      { localDate: "2026-12-24", activeSeconds: 90 },
      { localDate: "2026-12-20", activeSeconds: 600 },
      { localDate: "2026-12-01", activeSeconds: 6000 },
    ];
    expect(studyMinutes(usage, recentDays("2026-12-24"))).toBe(12);
  });
});
