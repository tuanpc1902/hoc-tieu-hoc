/** Gathers one child's report. The caller has already checked whose child it is. */
import "server-only";
import { loadCurriculum } from "../content/load";
import { db } from "../db";
import { localDate } from "../learn/rules";
import { secondsLeft } from "../learn/time";
import { needsReview, recentDays, studyMinutes } from "./report";

export async function overview(
  child: { id: string; grade: number; dailyMinutes: number },
  now: Date,
) {
  const where = { childId: child.id };
  const [curriculum, progress, attempts, usage, stars, left] = await Promise.all([
    loadCurriculum(child.grade),
    db.lessonProgress.findMany({ where }),
    db.attempt.findMany({ where, orderBy: [{ createdAt: "asc" }, { tryNumber: "asc" }] }),
    db.dailyUsage.findMany({ where }),
    db.reward.count({ where: { ...where, type: "star" } }),
    secondsLeft(db, child, now),
  ]);

  const done = new Set(progress.filter((p) => p.status === "completed").map((p) => p.lessonId));
  const review = new Set(needsReview(attempts));
  const today = localDate(now);

  return {
    started: attempts.length > 0,
    stars,
    minutesToday: studyMinutes(usage, [today]),
    minutesWeek: studyMinutes(usage, recentDays(today)),
    minutesLeft: Math.ceil(left / 60),
    subjects: curriculum.subjects.map((subject) => {
      const lessons = subject.topics.flatMap((t) => t.lessons);
      return {
        title: subject.title,
        total: lessons.length,
        done: lessons.filter((l) => done.has(l.id)).map((l) => l.title),
        review: lessons
          .filter((l) => l.exercises.some((e) => review.has(e.id)))
          .map((l) => l.title),
      };
    }),
  };
}
