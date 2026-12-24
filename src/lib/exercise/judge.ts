/**
 * What the child is told after a try. The player only ever sees a Verdict, so from M3 this can
 * run on the server without sending answers to the browser.
 */
import type { Exercise } from "../content/schema";
import { grade, type Response, type Result } from "./grade";
import { findFill, findSum } from "./solve";

export type Verdict = Result &
  (
    | { stage: "correct" }
    | { stage: "retry" }
    | { stage: "hint"; hint: string }
    | { stage: "model"; hint: string; solution: Response }
  );

export function solve(exercise: Exercise): Response {
  switch (exercise.type) {
    case "choice":
      return { optionId: exercise.answer.optionId };
    case "match":
      return { pairs: exercise.answer.pairs };
    case "order":
      return { order: exercise.answer.orders[0] ?? [] };
    case "fill-blank":
      return {
        blanks: Object.fromEntries(
          Object.entries(exercise.answer.blanks).map(([step, [first = ""]]) => [step, first]),
        ),
      };
    case "drag-drop": {
      const { answer, data } = exercise;
      const targets = data.targets.map((t) => t.id);
      if ("sum" in answer) {
        return { placements: { [targets[0]!]: findSum(data.items, answer.sum) ?? [] } };
      }
      const cards = findFill(targets.map((t) => answer.placements[t] ?? [])) ?? [];
      return { placements: Object.fromEntries(targets.map((t, i) => [t, [cards[i]!]])) };
    }
    case "self-practice":
      return { done: true };
  }
}

/** `previousWrongs` is how many tries at this exercise have already failed. */
export function judge(exercise: Exercise, response: Response, previousWrongs: number): Verdict {
  const result = grade(exercise, response);
  if (result.correct) return { ...result, stage: "correct" };
  if (exercise.type === "self-practice" || previousWrongs === 0) {
    return { ...result, stage: "retry" };
  }
  if (previousWrongs === 1) return { ...result, stage: "hint", hint: exercise.hint };
  return { ...result, stage: "model", hint: exercise.hint, solution: solve(exercise) };
}
