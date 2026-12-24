"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useStudyClock } from "./useStudyClock";
import { heartbeat, skipQuestion, submitAnswer } from "@/app/actions";
import { ExercisePlayer, type Outcome } from "@/components/exercise/ExercisePlayer";
import type { Response } from "@/lib/exercise/grade";
import type { PublicExercise } from "@/lib/exercise/public";
import type { Completion } from "@/lib/learn/service";

type Props = {
  childId: string;
  lessonId: string;
  exercises: PublicExercise[];
  start: number;
  grade: number;
  autoSpeak: boolean;
  exitHref: string;
};

export function LessonRunner({
  childId,
  lessonId,
  exercises,
  start,
  grade,
  autoSpeak,
  exitHref,
}: Props) {
  const router = useRouter();
  const [index, setIndex] = useState(start);
  const completion = useRef<Completion>(undefined);
  const [failed, setFailed] = useState(false);
  const timeUp = useRef(false);
  useStudyClock(childId, timeUp);
  const exercise = exercises[index]!;
  const target = { childId, lessonId, exerciseId: exercise.id };

  async function submit(response: Response) {
    const result = await submitAnswer({ ...target, response }).catch(async (error) => {
      // The server refuses new questions once the time is used up.
      if ((await heartbeat(childId)).timeUp) router.push("/rest");
      throw error;
    });
    completion.current = result.completed;
    if (result.timeUp) timeUp.current = true;
    return result.verdict;
  }

  async function next(outcome: Outcome) {
    setFailed(false);
    if (outcome.skipped) {
      try {
        completion.current = (await skipQuestion(target)).completed;
      } catch {
        return setFailed(true);
      }
    }
    if (index + 1 < exercises.length) {
      // The question in hand was finished; the next one waits for tomorrow.
      return timeUp.current ? router.push("/rest") : setIndex(index + 1);
    }
    const done = completion.current;
    const query = new URLSearchParams();
    if (done?.newStar) query.set("star", "1");
    if (done?.badge) query.set("badge", done.badge);
    router.push(`/lesson/${lessonId}/done?${query}`);
  }

  function leave() {
    if (window.confirm("Nghỉ ở đây nhé? Bài của con đã được lưu.")) router.push(exitHref);
  }

  return (
    <main className="mx-auto max-w-3xl p-4">
      <header className="topbar">
        <button type="button" className="button round" onClick={leave} aria-label="Nghỉ ở đây">
          ✕
        </button>
        <p className="progress">
          <span aria-hidden="true" className="dots">
            {exercises.map((e, i) => (
              <i key={e.id} data-on={i <= index} />
            ))}
          </span>
          Câu {index + 1} / {exercises.length}
        </p>
      </header>
      <ExercisePlayer
        key={exercise.id}
        exercise={exercise}
        grade={grade}
        autoSpeak={autoSpeak}
        submit={submit}
        onDone={next}
      />
      <p role="alert" className="text-center">
        {failed && "Chưa lưu được. Con bấm lại nhé."}
      </p>
    </main>
  );
}
