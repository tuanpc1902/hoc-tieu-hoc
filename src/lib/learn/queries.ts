/** Read-only lookups for the student screens. */
import "server-only";
import { findLesson, type Curriculum } from "../content/load";
import { db } from "../db";

export const progressOf = (childId: string) => db.lessonProgress.findMany({ where: { childId } });

/** The half-finished lesson the child touched last. */
export async function resumeLesson(childId: string, curriculum: Curriculum) {
  const half = await db.lessonProgress.findMany({
    where: { childId, nextExerciseIndex: { gt: 0 } },
  });
  const lessons = half.flatMap((row) => findLesson(curriculum, row.lessonId)?.lesson ?? []);
  const exerciseIds = lessons.flatMap((l) => l.exercises.map((e) => e.id));
  const latest = await db.attempt.findFirst({
    where: { childId, exerciseId: { in: exerciseIds } },
    orderBy: { createdAt: "desc" },
  });
  return (lessons.find((l) => l.exercises.some((e) => e.id === latest?.exerciseId)) ?? lessons[0])
    ?.id;
}
