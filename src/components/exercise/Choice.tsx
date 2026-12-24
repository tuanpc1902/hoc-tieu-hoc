import type { ExerciseOf } from "@/lib/exercise/public";
import { Card } from "./Card";
import type { ResponseOf, TemplateProps } from "./types";

type Props = TemplateProps<ExerciseOf<"choice">, ResponseOf<"optionId">>;

export function Choice({ exercise, value, onChange, locked, wrongParts, model }: Props) {
  return (
    <div className="row">
      {exercise.data.options.map((option) => (
        <Card
          key={option.id}
          card={option}
          disabled={locked}
          aria-pressed={value?.optionId === option.id}
          state={
            model?.optionId === option.id
              ? "model"
              : wrongParts.includes(option.id)
                ? "wrong"
                : undefined
          }
          onClick={() => onChange({ optionId: option.id })}
        />
      ))}
    </div>
  );
}
