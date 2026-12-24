"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/exercise/Icon";
import { say } from "@/components/exercise/speech";
import type { LessonState } from "@/lib/learn/rules";

const labels: Record<LessonState, string> = {
  done: "đã xong",
  started: "đang học",
  open: "học được",
  locked: "chưa mở",
};

type Item = { id: string; title: string; state: LessonState };

export function LessonPath({ lessons }: { lessons: Item[] }) {
  const [message, setMessage] = useState("");
  return (
    <>
      <ol className="path">
        {lessons.map((lesson, i) => {
          // The whole row is the control, so its name is the text the child can see.
          const row = (
            <>
              <span className="button round node" data-lesson={lesson.state} aria-hidden="true">
                {lesson.state === "locked" ? <Icon name="lock" /> : null}
                {lesson.state === "done" ? "★" : null}
                {lesson.state === "open" || lesson.state === "started" ? i + 1 : null}
              </span>
              <span>
                <strong>{lesson.title}</strong>
                <br />
                <small>{labels[lesson.state]}</small>
              </span>
            </>
          );
          return (
            <li key={lesson.id}>
              {lesson.state === "locked" ? (
                <button
                  type="button"
                  className="lesson-row"
                  onClick={() => {
                    const text = `Học bài “${lessons[i - 1]!.title}” trước đã nhé.`;
                    setMessage(text);
                    say(text, "vi").catch(() => {});
                  }}
                >
                  {row}
                </button>
              ) : (
                <Link
                  className="lesson-row"
                  href={`/lesson/${lesson.id}${lesson.state === "started" ? "/play" : ""}`}
                >
                  {row}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      <p role="status" className="text-center">
        {message}
      </p>
    </>
  );
}
