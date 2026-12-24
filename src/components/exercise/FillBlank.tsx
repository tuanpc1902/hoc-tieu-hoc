"use client";

import { useState } from "react";
import type { ExerciseOf } from "@/lib/exercise/public";
import type { ResponseOf, TemplateProps } from "./types";

type Props = TemplateProps<ExerciseOf<"fill-blank">, ResponseOf<"blanks">>;

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

export function FillBlank({ exercise, value, onChange, locked, wrongParts, model }: Props) {
  const { steps, input, tiles = [] } = exercise.data;
  const blanks = value?.blanks ?? {};
  const [chosen, setChosen] = useState<string>();
  // Without a choice by the child, tiles and keys go to the first empty blank.
  // After a mistake, a chosen blank that kept its answer was right: leave it alone.
  const keep = chosen && !(wrongParts.length > 0 && blanks[chosen]);
  const active = keep ? chosen : ((steps.find((s) => !blanks[s.id]) ?? steps[0])?.id ?? "");
  const set = (step: string, text: string) => onChange({ blanks: { ...blanks, [step]: text } });

  return (
    <div className="stack">
      {steps.map((step) => {
        const [before = "", after = ""] = step.template.split("{blank}");
        const name = step.template.replace("{blank}", "…");
        const text = blanks[step.id] ?? "";
        const state = wrongParts.includes(step.id) ? "wrong" : undefined;
        return (
          <p key={step.id} className="step">
            {before}
            {input === "tiles" ? (
              <button
                type="button"
                className="blank"
                data-state={state}
                disabled={locked}
                aria-label={text ? `Ô ${name}: ${text}. Bấm để xóa` : `Ô ${name}: trống`}
                aria-pressed={active === step.id}
                onClick={() => {
                  setChosen(step.id);
                  if (text) set(step.id, "");
                }}
              >
                {text || "…"}
              </button>
            ) : (
              <input
                className="blank"
                data-state={state}
                disabled={locked}
                aria-label={name}
                inputMode={input === "keypad" ? "numeric" : "text"}
                autoComplete="off"
                value={text}
                onFocus={() => setChosen(step.id)}
                onChange={(e) => set(step.id, e.target.value)}
              />
            )}
            {after}
            {model && <span className="model-answer"> ({model.blanks[step.id]})</span>}
          </p>
        );
      })}
      {input !== "text" && (
        <div className="row">
          {(input === "tiles" ? tiles : keys).map((key) => (
            <button
              key={key}
              type="button"
              className="tile"
              disabled={locked}
              onClick={() => {
                set(active, input === "tiles" ? key : (blanks[active] ?? "") + key);
                // A tile completes its blank; typed digits stay where they are.
                setChosen(input === "tiles" ? undefined : active);
              }}
            >
              {key}
            </button>
          ))}
          {input === "keypad" && (
            <button
              type="button"
              className="tile"
              disabled={locked}
              onClick={() => set(active, (blanks[active] ?? "").slice(0, -1))}
            >
              Xóa
            </button>
          )}
        </div>
      )}
    </div>
  );
}
