import type { ExerciseOf } from "@/lib/exercise/public";

export function SelfPractice({ exercise }: { exercise: ExerciseOf<"self-practice"> }) {
  return (
    <fieldset className="checklist">
      <legend>Con tự kiểm tra</legend>
      {exercise.data.checklist.map((line) => (
        <label key={line}>
          <input type="checkbox" /> {line}
        </label>
      ))}
    </fieldset>
  );
}
