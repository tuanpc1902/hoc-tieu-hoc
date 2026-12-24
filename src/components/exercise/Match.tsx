"use client";

import { useState } from "react";
import type { ExerciseOf } from "@/lib/exercise/public";
import { Card, type CardData } from "./Card";
import type { ResponseOf, TemplateProps } from "./types";

type Props = TemplateProps<ExerciseOf<"match">, ResponseOf<"pairs">>;

export function Match({ exercise, value, onChange, locked, wrongParts, model }: Props) {
  const { left, right } = exercise.data;
  const pairs = value?.pairs ?? [];
  const [chosen, setChosen] = useState<string>();
  // A pair is numbered by its left card, so the number stays put when another pair changes.
  const numberOfLeft = (id: string) => left.findIndex((c) => c.id === id) + 1;

  function column(cards: CardData[], side: 0 | 1) {
    return (
      <div className="stack">
        {cards.map((card) => {
          const pair = pairs.find((p) => p[side] === card.id);
          const number = pair && numberOfLeft(pair[0]);
          const name = card.text ?? card.alt;
          return (
            <Card
              key={card.id}
              card={card}
              disabled={locked}
              aria-label={number ? `${name}, cặp ${number}` : name}
              aria-pressed={side === 0 && chosen === card.id}
              data-pair={number}
              state={pair && wrongParts.includes(pair[0]) ? "wrong" : undefined}
              onClick={() => {
                if (side === 0) {
                  setChosen(card.id);
                  if (pair) onChange({ pairs: pairs.filter((p) => p !== pair) });
                } else if (chosen) {
                  const others = pairs.filter((p) => p[0] !== chosen && p[1] !== card.id);
                  onChange({ pairs: [...others, [chosen, card.id]] });
                  setChosen(undefined);
                }
              }}
            />
          );
        })}
      </div>
    );
  }

  const name = (cards: CardData[], id: string) => {
    const card = cards.find((c) => c.id === id);
    return card?.text ?? card?.alt;
  };

  return (
    <div className="stack">
      <div className="columns">
        {column(left, 0)}
        {column(right, 1)}
      </div>
      {model && (
        <p className="model-answer">
          Mẫu: {model.pairs.map(([l, r]) => `${name(left, l)} – ${name(right, r)}`).join("; ")}
        </p>
      )}
    </div>
  );
}
