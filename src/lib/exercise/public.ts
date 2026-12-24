/** The part of an exercise a browser may see: no answer, no hint, no spoken script. */
import type { Exercise } from "../content/schema";

type Stimulus = NonNullable<Exercise["stimulus"]>;
type Audio = Extract<Stimulus, { kind: "audio" }>;

/** The transcript of a graded clip is the answer, so only unmarked screens receive it. */
export type PublicStimulus =
  Exclude<Stimulus, Audio> | (Omit<Audio, "transcript"> & { transcript?: string });

export type PublicExercise = Exercise extends infer E
  ? E extends Exercise
    ? Omit<E, "answer" | "hint" | "stimulus"> & { stimulus?: PublicStimulus } & (E extends {
          type: "drag-drop";
        }
          ? { sum: boolean }
          : object)
    : never
  : never;

export type ExerciseOf<T extends Exercise["type"]> = Extract<PublicExercise, { type: T }>;

export function toPublic(exercise: Exercise): PublicExercise {
  const rest: Record<string, unknown> = { ...exercise };
  delete rest.answer;
  delete rest.hint;
  const { stimulus } = exercise;
  if (stimulus?.kind === "audio" && exercise.type !== "self-practice") {
    rest.stimulus = { kind: stimulus.kind, src: stimulus.src };
  }
  // Totals take several cards per target, so the screen needs to know which kind this is.
  if (exercise.type === "drag-drop") rest.sum = "sum" in exercise.answer;
  return rest as PublicExercise;
}
