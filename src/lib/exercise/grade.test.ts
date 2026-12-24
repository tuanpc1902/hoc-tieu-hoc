import { describe, expect, it } from "vitest";
import { fixtures } from "./fixtures";
import { grade, type Response } from "./grade";
import { judge, solve } from "./judge";

const cases: [keyof typeof fixtures, string, Response, string[]][] = [
  ["choice", "right option", { optionId: "n5" }, []],
  ["choice", "wrong option", { optionId: "n4" }, ["n4"]],
  [
    "fillBlank",
    "thousands spaces and stray spaces",
    { blanks: { total: " 2 4 ", left: "19" } },
    [],
  ],
  ["fillBlank", "one wrong step", { blanks: { total: "24", left: "18" } }, ["left"]],
  ["order", "right order", { order: ["a", "b", "c"] }, []],
  ["order", "two swapped", { order: ["a", "c", "b"] }, ["c", "b"]],
  ["dragDrop", "right cards", { placements: { onset: ["b"], rhyme: ["an"] } }, []],
  ["dragDrop", "wrong onset", { placements: { onset: ["d"], rhyme: ["an"] } }, ["onset"]],
  ["money", "exact total", { placements: { pay: ["m10", "m5"] } }, []],
  ["money", "too little", { placements: { pay: ["m10", "m2"] } }, ["pay"]],
  [
    "match",
    "both pairs",
    {
      pairs: [
        ["l2", "r1"],
        ["l1", "r2"],
      ],
    },
    [],
  ],
  [
    "match",
    "crossed pairs",
    {
      pairs: [
        ["l1", "r1"],
        ["l2", "r2"],
      ],
    },
    ["l1", "l2"],
  ],
  ["selfPractice", "done", { done: true }, []],
];

describe("grade", () => {
  it.each(cases)("%s: %s", (name, _label, response, wrongParts) => {
    expect(grade(fixtures[name], response)).toEqual({
      correct: wrongParts.length === 0,
      wrongParts,
    });
  });

  const word = (answer: string, extra: object = {}) => ({
    ...fixtures.fillBlank,
    type: "fill-blank" as const,
    data: { input: "text" as const, steps: [{ id: "s", template: "{blank}" }] },
    answer: { blanks: { s: [answer] }, ...extra },
    hint: "h",
  });

  it("requires the right tone mark but accepts either Unicode form", () => {
    expect(grade(word("lá"), { blanks: { s: "la" } }).correct).toBe(false);
    expect(grade(word("lá"), { blanks: { s: "la\u0301" } }).correct).toBe(true);
  });

  it("ignores letter case only when told to", () => {
    expect(grade(word("Hà"), { blanks: { s: "hà" } }).correct).toBe(false);
    expect(grade(word("Hà", { caseSensitive: false }), { blanks: { s: "hà" } }).correct).toBe(true);
  });
});

describe("judge", () => {
  const wrong = { optionId: "n4" };

  it("moves from retry to hint to worked answer", () => {
    expect(judge(fixtures.choice, wrong, 0)).toMatchObject({ correct: false, stage: "retry" });
    expect(judge(fixtures.choice, wrong, 0)).not.toHaveProperty("hint");
    expect(judge(fixtures.choice, wrong, 1)).toMatchObject({
      stage: "hint",
      hint: "Chạm vào từng quả và đếm nhé.",
    });
    expect(judge(fixtures.choice, wrong, 2)).toMatchObject({
      stage: "model",
      solution: { optionId: "n5" },
    });
  });

  it.each(Object.entries(fixtures))("has a worked answer that grades as right: %s", (_, x) => {
    expect(grade(x, solve(x)).correct).toBe(true);
  });
});
