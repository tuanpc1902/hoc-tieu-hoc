"use client";

import { useRef, useState } from "react";
import { ExercisePlayer } from "@/components/exercise/ExercisePlayer";
import type { Exercise } from "@/lib/content/schema";
import { fixtures, stimulusFixtures } from "@/lib/exercise/fixtures";
import type { Response } from "@/lib/exercise/grade";
import { judge } from "@/lib/exercise/judge";
import { toPublic } from "@/lib/exercise/public";

const examples: [string, Exercise][] = [
  ...Object.entries(fixtures),
  ...stimulusFixtures.map((x): [string, Exercise] => [x.id, x]),
];

export function Sandbox() {
  const [name, setName] = useState("choice");
  const [grade, setGrade] = useState(3);
  const [round, setRound] = useState(0);
  const [note, setNote] = useState("");
  const wrongs = useRef(0);
  const exercise = examples.find(([n]) => n === name)![1];

  function restart() {
    wrongs.current = 0;
    setRound((r) => r + 1);
    setNote("");
  }

  // Local stand-in for the server call that M3 adds.
  async function submit(response: Response) {
    const verdict = judge(exercise, response, wrongs.current);
    if (!verdict.correct) wrongs.current += 1;
    return verdict;
  }

  return (
    <main className="mx-auto max-w-3xl p-4">
      <div className="row">
        <label>
          Dạng bài{" "}
          <select
            className="select"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              restart();
            }}
          >
            {examples.map(([n]) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label>
          Lớp{" "}
          <select
            className="select"
            value={grade}
            onChange={(e) => {
              setGrade(Number(e.target.value));
              restart();
            }}
          >
            <option>1</option>
            <option>3</option>
          </select>
        </label>
        <button type="button" className="button" onClick={restart}>
          Làm lại
        </button>
      </div>
      <ExercisePlayer
        key={`${name}-${grade}-${round}`}
        exercise={toPublic(exercise)}
        grade={grade}
        autoSpeak={false}
        submit={submit}
        onDone={(outcome) => setNote(`Kết quả: ${JSON.stringify(outcome)}`)}
      />
      <p>{note}</p>
    </main>
  );
}
