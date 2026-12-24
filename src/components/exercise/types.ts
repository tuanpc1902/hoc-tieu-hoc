import type { Response } from "@/lib/exercise/grade";

/** What every template receives from the player. */
export type TemplateProps<Exercise, Answer extends Response> = {
  exercise: Exercise;
  value: Answer | undefined;
  onChange: (value: Answer) => void;
  locked: boolean;
  wrongParts: string[];
  /** Set from the third wrong try, so the template can point at the right answer. */
  model: Answer | undefined;
};

export type ResponseOf<K extends string> = Extract<Response, Record<K, unknown>>;
