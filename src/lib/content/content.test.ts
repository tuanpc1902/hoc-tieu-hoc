import { describe, expect, it } from "vitest";
import { grade as mark } from "../exercise/grade";
import { solve } from "../exercise/judge";
import { loadCurriculum } from "./load";

describe.each([1, 3])("published content for grade %i", (number) => {
  it("covers all three subjects", async () => {
    const { subjects } = await loadCurriculum(number);
    expect(subjects.map((s) => s.slug)).toEqual(["math", "vietnamese", "english"]);
  });

  it("accepts its own answer to every exercise", async () => {
    const { subjects } = await loadCurriculum(number);
    const exercises = subjects.flatMap((s) =>
      s.topics.flatMap((t) => t.lessons.flatMap((l) => l.exercises)),
    );
    const unsolvable = exercises.filter((e) => !mark(e, solve(e)).correct).map((e) => e.id);
    expect(unsolvable).toEqual([]);
  });

  it("does not put the right choice in the same place every time", async () => {
    const { subjects } = await loadCurriculum(number);
    const places = subjects
      .flatMap((s) => s.topics.flatMap((t) => t.lessons.flatMap((l) => l.exercises)))
      .flatMap((e) =>
        e.type === "choice" ? [e.data.options.findIndex((o) => o.id === e.answer.optionId)] : [],
      );
    const first = places.filter((p) => p === 0).length;
    expect(first / places.length).toBeLessThan(0.5);
  });
});

it("does not accept a lowercase name where capitals are being practised", async () => {
  const { subjects } = await loadCurriculum(3);
  const exercise = subjects
    .flatMap((s) => s.topics.flatMap((t) => t.lessons.flatMap((l) => l.exercises)))
    .find((e) => e.id === "g3-viet-spelling-006")!;
  expect(mark(exercise, { blanks: { s0: "minh" } }).correct).toBe(false);
  expect(mark(exercise, { blanks: { s0: "Minh" } }).correct).toBe(true);
});
