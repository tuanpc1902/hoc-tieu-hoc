"use client";

import { useState } from "react";
import type { ExerciseOf } from "@/lib/exercise/public";
import { Card, CardFace } from "./Card";
import { dragSource, dropTarget } from "./drag";
import type { ResponseOf, TemplateProps } from "./types";

type Props = TemplateProps<ExerciseOf<"drag-drop">, ResponseOf<"placements">>;

export function DragDrop({ exercise, value, onChange, locked, wrongParts, model }: Props) {
  const { items, targets } = exercise.data;
  const [held, setHeld] = useState<string>();
  const placements = value?.placements ?? {};
  const used = Object.values(placements).flat();
  const find = (id: string) => items.find((i) => i.id === id);
  const names = (ids: string[]) => ids.map((id) => find(id)?.text ?? find(id)?.alt).join(", ");

  function put(target: string, id: string | undefined) {
    if (locked) return;
    const next = Object.fromEntries(
      Object.entries(placements).map(([t, ids]) => [t, ids.filter((other) => other !== id)]),
    );
    // With nothing in hand, touching a filled place sends its cards back.
    if (!id || !find(id)) next[target] = [];
    else next[target] = exercise.sum ? [...(next[target] ?? []), id] : [id];
    setHeld(undefined);
    onChange({ placements: next });
  }

  return (
    <div className="stack">
      <div className="row">
        {items
          .filter((i) => !used.includes(i.id))
          .map((i) => (
            <Card
              key={i.id}
              card={i}
              disabled={locked}
              aria-pressed={held === i.id}
              {...dragSource(i.id)}
              onClick={() => setHeld(i.id)}
            />
          ))}
      </div>
      <div className="row">
        {targets.map((target) => {
          const inside = placements[target.id] ?? [];
          return (
            <button
              key={target.id}
              type="button"
              className="slot"
              disabled={locked}
              data-state={wrongParts.includes(target.id) ? "wrong" : undefined}
              aria-label={`Ô ${target.label}: ${names(inside) || "trống"}`}
              onClick={() => put(target.id, held)}
              {...dropTarget((id) => find(id) && put(target.id, id))}
            >
              <small>{target.label}</small>
              {inside.length === 0
                ? "…"
                : inside.map((id) => <CardFace key={id} card={find(id)!} />)}
              {model && <span className="model-answer">{names(model.placements[target.id]!)}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
