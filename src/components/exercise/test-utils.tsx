import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, vi } from "vitest";
import type { Exercise } from "@/lib/content/schema";
import { judge } from "@/lib/exercise/judge";
import { toPublic } from "@/lib/exercise/public";
import { ExercisePlayer } from "./ExercisePlayer";

afterEach(cleanup);

export function play(exercise: Exercise, grade = 3) {
  const onDone = vi.fn();
  let wrongs = 0;
  render(
    <ExercisePlayer
      exercise={toPublic(exercise)}
      grade={grade}
      autoSpeak={false}
      submit={async (response) => {
        const verdict = judge(exercise, response, wrongs);
        if (!verdict.correct) wrongs += 1;
        return verdict;
      }}
      onDone={onDone}
    />,
  );
  const user = userEvent.setup();
  const button = (name: string | RegExp) => screen.getByRole("button", { name });
  const press = (name: string | RegExp) => user.click(button(name));
  const feedback = () => screen.getByRole("status").textContent;
  return { user, button, press, feedback, onDone };
}
