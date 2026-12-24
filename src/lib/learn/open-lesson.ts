/** Looks up a lesson for a screen. Unknown lessons are 404; locked ones go back to the map. */
import "server-only";
import { notFound, redirect } from "next/navigation";
import { findLesson } from "../content/load";
import { requireTime, student } from "../session";
import { progressOf } from "./queries";
import { lessonStates } from "./rules";

/** `untimed` is for the finished screen, which is shown even when time has just run out. */
export async function openLesson(lessonId: string, { untimed = false } = {}) {
  const { child, curriculum } = await student();
  if (!untimed) await requireTime(child);
  const found = findLesson(curriculum, lessonId);
  if (!found) notFound();
  const progress = await progressOf(child.id);
  const ids = found.topic.lessons.map((l) => l.id);
  const state = lessonStates(ids, progress)[ids.indexOf(lessonId)]!;
  if (state === "locked") redirect(`/learn/${found.subject.slug}`);
  const next = found.topic.lessons[ids.indexOf(lessonId) + 1];
  const row = progress.find((p) => p.lessonId === lessonId);
  const completed = state === "done";
  return { child, curriculum, ...found, next, completed, start: row?.nextExerciseIndex ?? 0 };
}
