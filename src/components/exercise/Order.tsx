import type { ExerciseOf } from "@/lib/exercise/public";
import { Card, CardFace } from "./Card";
import { dragSource, dropTarget } from "./drag";
import type { ResponseOf, TemplateProps } from "./types";

type Props = TemplateProps<ExerciseOf<"order">, ResponseOf<"order">>;

export function Order({ exercise, value, onChange, locked, wrongParts, model }: Props) {
  const { items } = exercise.data;
  const order = value?.order ?? [];
  const card = (id: string) => items.find((i) => i.id === id)!;
  const add = (id: string) => {
    if (!locked && items.some((i) => i.id === id) && !order.includes(id))
      onChange({ order: [...order, id] });
  };
  const label = (id: string) => card(id).text ?? card(id).alt;

  return (
    <div className="stack">
      <div className="row">
        {items
          .filter((i) => !order.includes(i.id))
          .map((i) => (
            <Card
              key={i.id}
              card={i}
              disabled={locked}
              {...dragSource(i.id)}
              onClick={() => add(i.id)}
            />
          ))}
      </div>
      <ol className="row answer-row" aria-label="Thứ tự của con" {...dropTarget(add)}>
        {items.map((_, position) => {
          const id = order[position];
          return (
            <li key={position}>
              {id ? (
                <button
                  type="button"
                  className="tile"
                  disabled={locked}
                  data-state={wrongParts.includes(id) ? "wrong" : undefined}
                  aria-label={`Vị trí ${position + 1}: ${label(id)}. Bấm để trả lại`}
                  onClick={() => onChange({ order: order.filter((o) => o !== id) })}
                >
                  <span className="badge">{position + 1}</span>
                  <CardFace card={card(id)} />
                </button>
              ) : (
                <span className="empty">{position + 1}</span>
              )}
            </li>
          );
        })}
      </ol>
      {model && <p className="model-answer">Thứ tự mẫu: {model.order.map(label).join(" → ")}</p>}
    </div>
  );
}
