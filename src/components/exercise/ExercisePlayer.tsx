"use client";

import { useEffect, useState } from "react";
import { useAbortOnLeave } from "@/components/useAbortOnLeave";
import type { Response } from "@/lib/exercise/grade";
import type { Verdict } from "@/lib/exercise/judge";
import type { PublicExercise } from "@/lib/exercise/public";
import { sendWhenOnline } from "@/lib/offline";
import { Choice } from "./Choice";
import { DragDrop } from "./DragDrop";
import { FillBlank } from "./FillBlank";
import { Icon, type IconName } from "./Icon";
import { Match } from "./Match";
import { Order } from "./Order";
import { SelfPractice } from "./SelfPractice";
import { say } from "./speech";
import { Stimulus } from "./Stimulus";
import type { ResponseOf } from "./types";

export type Outcome = { tries: number; needsReview: boolean; skipped?: boolean };

type Props = {
  exercise: PublicExercise;
  grade: number;
  autoSpeak: boolean;
  /** `requestId` stays the same when one answer is sent again. */
  submit: (response: Response, requestId: string) => Promise<Verdict>;
  onDone: (outcome: Outcome) => void;
};

const WAITING = "Đang chờ mạng";

type Message = { kind: "correct" | "retry" | "hint" | "model"; icon: IconName; text: string };

function messageFor(verdict: Verdict, type: PublicExercise["type"]): Message {
  switch (verdict.stage) {
    case "correct":
      return { kind: "correct", icon: "check", text: "Đúng rồi!" };
    case "retry":
      return { kind: "retry", icon: "retry", text: "Con thử lại nhé." };
    case "hint":
      return { kind: "hint", icon: "hint", text: verdict.hint };
    case "model": {
      // Only choice cards can be outlined; the other templates print the answer.
      const where = type === "choice" ? "được viền" : "ở phía trên";
      return { kind: "model", icon: "point", text: `Mình cùng làm: làm theo mẫu ${where} nhé.` };
    }
  }
}

function isComplete(exercise: PublicExercise, response: Response | undefined) {
  if (!response) return false;
  if ("placements" in response && exercise.type === "drag-drop") {
    return exercise.data.targets.every((t) => (response.placements[t.id]?.length ?? 0) > 0);
  }
  if ("pairs" in response && exercise.type === "match") {
    return response.pairs.length === exercise.data.left.length;
  }
  if ("order" in response && exercise.type === "order") {
    return response.order.length === exercise.data.items.length;
  }
  if ("blanks" in response && exercise.type === "fill-blank") {
    return exercise.data.steps.every((s) => response.blanks[s.id]?.trim());
  }
  return true;
}

/** In exercises with several parts, only the wrong ones go back to the child. */
function keepRightParts(response: Response, wrong: string[]): Response {
  const right = ([key]: [string, unknown]) => !wrong.includes(key);
  if ("blanks" in response) {
    return { blanks: Object.fromEntries(Object.entries(response.blanks).filter(right)) };
  }
  if ("placements" in response) {
    return { placements: Object.fromEntries(Object.entries(response.placements).filter(right)) };
  }
  if ("pairs" in response) return { pairs: response.pairs.filter(([l]) => !wrong.includes(l)) };
  if ("order" in response) {
    // Positions matter: keep the leading run so no card moves when the others go back.
    const first = response.order.findIndex((id) => wrong.includes(id));
    return { order: first < 0 ? response.order : response.order.slice(0, first) };
  }
  return response;
}

export function ExercisePlayer({ exercise, grade, autoSpeak, submit, onDone }: Props) {
  const [value, setValue] = useState<Response>();
  const [message, setMessage] = useState<Message | { kind: "ask"; icon: IconName; text: string }>();
  const [wrongParts, setWrongParts] = useState<string[]>([]);
  const [model, setModel] = useState<Response>();
  const [tries, setTries] = useState(0);
  const [needsReview, setNeedsReview] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const done = message?.kind === "correct";
  const leaving = useAbortOnLeave();
  const { prompt } = exercise;
  // Grade 1 choices are a single action, so touching a card is the answer.
  const instant = grade === 1 && exercise.type === "choice";

  // Without its recording a spelling or listening question cannot be answered.
  function audioUnavailable() {
    setAudioFailed(true);
    // Success and waiting messages stay: the screen depends on the first, the child on both.
    setMessage((now) =>
      now?.kind === "correct" || now?.text === WAITING
        ? now
        : { kind: "ask", icon: "hint", text: "Chưa phát được âm thanh." },
    );
  }

  // Only a tap counts as a failure: browsers may block the automatic reading.
  const speak = () =>
    say(prompt.text, prompt.lang, prompt.audio).catch(() => {
      if (exercise.skill) audioUnavailable();
    });

  useEffect(() => {
    if (autoSpeak) say(prompt.text, prompt.lang, prompt.audio).catch(() => {});
  }, [autoSpeak, prompt.text, prompt.lang, prompt.audio]);

  async function check(response: Response | undefined) {
    if (!isComplete(exercise, response)) {
      setMessage({ kind: "ask", icon: "hint", text: "Con trả lời đủ rồi bấm Kiểm tra nhé." });
      return;
    }
    setBusy(true);
    try {
      // Not randomUUID: it needs HTTPS, and a tablet may reach the server without it.
      const requestId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      const verdict = await sendWhenOnline(
        () => submit(response!, requestId),
        () => setMessage({ kind: "ask", icon: "retry", text: WAITING }),
        leaving(),
      );
      setTries((n) => n + 1);
      setWrongParts(verdict.wrongParts);
      setMessage(
        practice
          ? { kind: "correct", icon: "check", text: "Con đã tự luyện xong." }
          : messageFor(verdict, exercise.type),
      );
      if (!verdict.correct) setValue(keepRightParts(response!, verdict.wrongParts));
      if (verdict.stage === "model") {
        setModel(verdict.solution);
        setNeedsReview(true);
      }
    } catch {
      setMessage({ kind: "ask", icon: "retry", text: "Chưa gửi được. Con thử lại nhé." });
    } finally {
      setBusy(false);
    }
  }

  function change(next: Response) {
    setValue(next);
    setWrongParts([]);
    if (instant) void check(next);
  }

  const common = { locked: done || busy, wrongParts, onChange: change };
  let template;
  switch (exercise.type) {
    case "choice":
      template = (
        <Choice
          {...common}
          exercise={exercise}
          value={value as ResponseOf<"optionId"> | undefined}
          model={model as ResponseOf<"optionId"> | undefined}
        />
      );
      break;
    case "fill-blank":
      template = (
        <FillBlank
          {...common}
          exercise={exercise}
          value={value as ResponseOf<"blanks"> | undefined}
          model={model as ResponseOf<"blanks"> | undefined}
        />
      );
      break;
    case "order":
      template = (
        <Order
          {...common}
          exercise={exercise}
          value={value as ResponseOf<"order"> | undefined}
          model={model as ResponseOf<"order"> | undefined}
        />
      );
      break;
    case "drag-drop":
      template = (
        <DragDrop
          {...common}
          exercise={exercise}
          value={value as ResponseOf<"placements"> | undefined}
          model={model as ResponseOf<"placements"> | undefined}
        />
      );
      break;
    case "match":
      template = (
        <Match
          {...common}
          exercise={exercise}
          value={value as ResponseOf<"pairs"> | undefined}
          model={model as ResponseOf<"pairs"> | undefined}
        />
      );
      break;
    case "self-practice":
      template = <SelfPractice exercise={exercise} />;
      break;
  }
  const practice = exercise.type === "self-practice";

  return (
    <section className={`exercise g${grade}`}>
      <div className="ask">
        <button type="button" className="button round" onClick={speak} aria-label="Nghe đề bài">
          <Icon name="speaker" />
        </button>
        <h1 lang={prompt.lang}>{prompt.text}</h1>
      </div>
      {exercise.stimulus && (
        <Stimulus data={exercise.stimulus} lang={prompt.lang} onUnavailable={audioUnavailable} />
      )}
      {template}
      <div role="status" className="feedback" data-kind={message?.kind}>
        {message && (
          <>
            <Icon name={message.icon} /> {message.text}
          </>
        )}
      </div>
      <div className="row">
        {done ? (
          <button
            type="button"
            className="button primary"
            autoFocus
            onClick={() => onDone({ tries, needsReview })}
          >
            Câu tiếp
          </button>
        ) : (
          <>
            {!instant && (
              <button
                type="button"
                className="button primary"
                disabled={busy}
                onClick={() => check(practice ? { done: true } : value)}
              >
                {practice ? "Con làm xong" : "Kiểm tra"}
              </button>
            )}
            {audioFailed && (
              <button
                type="button"
                className="button"
                disabled={busy}
                onClick={() => onDone({ tries, needsReview, skipped: true })}
              >
                Bỏ qua câu này
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
