/** Scoring for every template. Rules: docs/design/06-exercise-templates.md */
import type { Exercise } from "../content/schema";

export type Response =
  | { optionId: string }
  | { placements: Record<string, string[]> }
  | { pairs: [string, string][] }
  | { blanks: Record<string, string> }
  | { order: string[] }
  | { done: true };

export type Result = { correct: boolean; wrongParts: string[] };

function normalise(value: string, caseSensitive: boolean) {
  let out = value.normalize("NFC").trim().replace(/\s+/g, " ");
  if (/^[\d ]+$/.test(out)) out = out.replaceAll(" ", "");
  return caseSensitive ? out : out.toLocaleLowerCase("vi");
}

function wrongPartsOf(exercise: Exercise, response: Response): string[] {
  if (exercise.type === "choice" && "optionId" in response) {
    return response.optionId === exercise.answer.optionId ? [] : [response.optionId];
  }
  if (exercise.type === "drag-drop" && "placements" in response) {
    const { answer, data } = exercise;
    const targets = data.targets.map((t) => t.id);
    const placed = (target: string) => response.placements[target] ?? [];
    if ("sum" in answer) {
      const total = [...new Set(targets.flatMap(placed))].reduce(
        (sum, id) => sum + (data.items.find((i) => i.id === id)?.value ?? 0),
        0,
      );
      return total === answer.sum ? [] : targets;
    }
    return targets.filter((target) => {
      const [card, ...extra] = placed(target);
      return !card || extra.length > 0 || !answer.placements[target]?.includes(card);
    });
  }
  if (exercise.type === "match" && "pairs" in response) {
    const given = new Map(response.pairs);
    return exercise.answer.pairs.filter(([l, r]) => given.get(l) !== r).map(([l]) => l);
  }
  if (exercise.type === "fill-blank" && "blanks" in response) {
    const sensitive = exercise.answer.caseSensitive ?? true;
    return exercise.data.steps
      .map((s) => s.id)
      .filter((step) => {
        const given = normalise(response.blanks[step] ?? "", sensitive);
        const accepted = exercise.answer.blanks[step] ?? [];
        return !accepted.some((a) => normalise(a, sensitive) === given);
      });
  }
  if (exercise.type === "order" && "order" in response) {
    // Compare with whichever accepted order is closest to the child's.
    const misplaced = exercise.answer.orders.map((order) => [
      ...response.order.filter((id, i) => order[i] !== id),
      ...order.slice(response.order.length),
    ]);
    return misplaced.reduce((best, next) => (next.length < best.length ? next : best));
  }
  if (exercise.type === "self-practice" && "done" in response) return [];
  throw new Error(`Response does not fit a ${exercise.type} exercise`);
}

export function grade(exercise: Exercise, response: Response): Result {
  const wrongParts = wrongPartsOf(exercise, response);
  return { correct: wrongParts.length === 0, wrongParts };
}
