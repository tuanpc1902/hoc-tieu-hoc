"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useStudyClock } from "./useStudyClock";
import { heartbeat, skipQuestion, submitAnswer } from "@/app/actions";
import { ExercisePlayer, type Outcome } from "@/components/exercise/ExercisePlayer";
import { useAbortOnLeave } from "@/components/useAbortOnLeave";
import type { Response } from "@/lib/exercise/grade";
import type { PublicExercise } from "@/lib/exercise/public";
import type { Completion } from "@/lib/learn/service";
import { isOffline, sendWhenOnline } from "@/lib/offline";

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
  const [notice, setNotice] = useState("");
  const sending = useRef(false);
  // True until the latest answer or skip has reached the server.
  const unsent = useRef(false);
  const leaving = useAbortOnLeave();
  const timeUp = useRef(false);
  useStudyClock(childId, timeUp);
  const exercise = exercises[index]!;
  const target = { childId, lessonId, exerciseId: exercise.id };

  async function submit(response: Response, requestId: string) {
    unsent.current = true;
    const result = await submitAnswer({ ...target, response, requestId }).catch(async (error) => {
      // The server refuses new questions once the time is used up.
      if (!isOffline(error) && (await heartbeat(childId)).timeUp) router.push("/rest");
      throw error;
    });
    unsent.current = false;
    completion.current = result.completed;
    if (result.timeUp) timeUp.current = true;
    return result.verdict;
  }

  async function next(outcome: Outcome) {
    setNotice("");
    if (outcome.skipped) {
      if (sending.current) return;
      sending.current = true;
      unsent.current = true;
      try {
        const result = await sendWhenOnline(
          () => skipQuestion(target),
          () => setNotice("Đang chờ mạng"),
          leaving(),
        );
        unsent.current = false;
        completion.current = result.completed;
        setNotice("");
      } catch {
        return setNotice("Chưa lưu được. Con bấm lại nhé.");
      } finally {
        sending.current = false;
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
    const saved = unsent.current ? "Câu vừa làm chưa lưu được." : "Bài của con đã được lưu.";
    if (window.confirm(`Nghỉ ở đây nhé? ${saved}`)) router.push(exitHref);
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
        {notice}
      </p>
    </main>
  );
}
