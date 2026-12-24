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

  switch (exercise.type) {
    case "choice":
      limit("options", exercise.data.options.length);
      known("option", ids(exercise.data.options), [exercise.answer.optionId]);
      break;
    case "drag-drop":
      if ("placements" in exercise.answer) {
        known("target", ids(exercise.data.targets), Object.keys(exercise.answer.placements));
        known("item", ids(exercise.data.items), Object.values(exercise.answer.placements).flat());
      }
      break;
    case "match":
      limit("pairs", exercise.answer.pairs.length);
      known(
        "left item",
        ids(exercise.data.left),
        exercise.answer.pairs.map(([left]) => left),
      );
      known(
        "right item",
        ids(exercise.data.right),
        exercise.answer.pairs.map(([, right]) => right),
      );
      break;
    case "order":
      known("item", ids(exercise.data.items), exercise.answer.orders.flat());
      break;
    case "fill-blank": {
      const steps = ids(exercise.data.steps);
      const answered = Object.keys(exercise.answer.blanks);
      known("step", steps, answered);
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
