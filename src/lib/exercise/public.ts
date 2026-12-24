/** The part of an exercise a browser may see: no answer and no hint. */
import type { Exercise } from "../content/schema";

export type PublicExercise = Exercise extends infer E
  ? E extends Exercise
    ? Omit<E, "answer" | "hint"> & (E extends { type: "drag-drop" } ? { sum: boolean } : object)
    : never
  : never;

export type ExerciseOf<T extends Exercise["type"]> = Extract<PublicExercise, { type: T }>;

export function toPublic(exercise: Exercise): PublicExercise {
  const rest: Record<string, unknown> = { ...exercise };
  delete rest.answer;
  delete rest.hint;
  // Totals take several cards per target, so the screen needs to know which kind this is.
  if (exercise.type === "drag-drop") rest.sum = "sum" in exercise.answer;
  return rest as PublicExercise;
}
