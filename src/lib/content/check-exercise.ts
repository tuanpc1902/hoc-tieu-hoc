/** Rules a schema cannot express: references between fields and per-grade limits. */
import type { Exercise, Grade } from "./schema";

export function checkExercise(exercise: Exercise, grade: Grade): string[] {
  const errors: string[] = [];
  const known = (kind: string, ids: string[], refs: string[]) => {
    for (const ref of refs) if (!ids.includes(ref)) errors.push(`unknown ${kind} "${ref}"`);
  };
  const limit = (kind: string, count: number) => {
    if (count > grade.maxOptions) errors.push(`${kind}: at most ${grade.maxOptions}, got ${count}`);
  };
  const ids = (list: { id: string }[]) => list.map((i) => i.id);
  const unique = (kind: string, list: { id: string }[]) => {
    const all = ids(list);
    for (const id of new Set(all.filter((id, i) => all.indexOf(id) !== i))) {
      errors.push(`repeated ${kind} id "${id}"`);
    }
  };

  switch (exercise.type) {
    case "choice":
      unique("option", exercise.data.options);
      limit("options", exercise.data.options.length);
      known("option", ids(exercise.data.options), [exercise.answer.optionId]);
      break;
    case "drag-drop": {
      const { items, targets } = exercise.data;
      unique("item", items);
      unique("target", targets);
      if ("sum" in exercise.answer) {
        if (!canSum(items, exercise.answer.sum)) {
          errors.push(`sum ${exercise.answer.sum} cannot be made from the item values`);
        }
        break;
      }
      const { placements } = exercise.answer;
      known("target", ids(targets), Object.keys(placements));
      known("item", ids(items), Object.values(placements).flat());
      const accepted = ids(targets).map((t) => placements[t] ?? []);
      if (!canFill(accepted)) errors.push("cannot fill every target with a different item");
      break;
    }
    case "match": {
      const { left, right } = exercise.data;
      const { pairs } = exercise.answer;
      const lefts = pairs.map(([l]) => l);
      const rights = pairs.map(([, r]) => r);
      unique("left item", left);
      unique("right item", right);
      limit("pairs", pairs.length);
      known("left item", ids(left), lefts);
      known("right item", ids(right), rights);
      if (!sameCards(ids(left), lefts) || !sameCards(ids(right), rights)) {
        errors.push("answer must pair every card exactly once");
      }
      break;
    }
    case "order": {
      const all = ids(exercise.data.items);
      unique("item", exercise.data.items);
      known("item", all, exercise.answer.orders.flat());
      if (!exercise.answer.orders.every((order) => sameCards(all, order))) {
        errors.push("each order must use every item exactly once");
      }
      break;
    }
    case "fill-blank": {
      const steps = ids(exercise.data.steps);
      const answered = Object.keys(exercise.answer.blanks);
      const { input, tiles = [] } = exercise.data;
      unique("step", exercise.data.steps);
      known("step", steps, answered);
      if (grade.grade === 1 && input !== "tiles") errors.push("grade 1 fills blanks with tiles");
      if (input === "tiles") {
        const offered = tiles.map((t) => t.normalize("NFC"));
        for (const [step, answers] of Object.entries(exercise.answer.blanks)) {
          if (!answers.some((a) => offered.includes(a.normalize("NFC")))) {
            errors.push(`no tile for step "${step}"`);
          }
        }
      }
      for (const step of steps) {
        if (!answered.includes(step)) errors.push(`step "${step}" has no answer`);
      }
      break;
    }
  }

  const needsAudio = exercise.skill !== undefined || exercise.stimulus?.kind === "audio";
  if (needsAudio && !exercise.prompt.audio && exercise.stimulus?.kind !== "audio") {
    errors.push("needs recorded audio (prompt.audio)");
  }
  return errors;
}

const sameCards = (a: string[], b: string[]) =>
  JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());

/** Whether some selection of cards adds up to the target. */
function canSum(items: { value?: number }[], target: number): boolean {
  let totals = new Set([0]);
  for (const { value } of items) {
    if (value === undefined) return false;
    totals = new Set([...totals, ...[...totals].map((t) => t + value)]);
  }
  return totals.has(target);
}

/** Whether each target can take its own accepted item. */
function canFill(accepted: string[][], used: ReadonlySet<string> = new Set()): boolean {
  const [first, ...rest] = accepted;
  if (!first) return true;
  return first.some((item) => !used.has(item) && canFill(rest, new Set([...used, item])));
}

/** Every media path an exercise refers to, relative to the media directory. */
export function mediaPaths(exercise: Exercise): string[] {
  const paths = [exercise.prompt.audio];
  const { stimulus } = exercise;
  if (stimulus?.kind === "audio" || stimulus?.kind === "image") paths.push(stimulus.src);
  if (exercise.type === "choice") paths.push(...exercise.data.options.map((o) => o.image));
  if (exercise.type === "order" || exercise.type === "drag-drop") {
    paths.push(...exercise.data.items.map((i) => i.image));
  }
  if (exercise.type === "match") {
    paths.push(...[...exercise.data.left, ...exercise.data.right].map((i) => i.image));
  }
  return paths.filter((p): p is string => p !== undefined);
}
