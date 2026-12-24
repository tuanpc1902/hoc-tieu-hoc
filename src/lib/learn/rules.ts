/** Unlocking and rewards. Rules: docs/design/03-user-flows.md */

export type ProgressRow = { lessonId: string; status: string; nextExerciseIndex: number };
export type LessonState = "done" | "started" | "open" | "locked";

/** States of one topic's lessons, in their editorial order. */
export function lessonStates(lessonIds: string[], progress: ProgressRow[]): LessonState[] {
  const rows = new Map(progress.map((p) => [p.lessonId, p]));
  return lessonIds.map((id, i) => {
    const row = rows.get(id);
    if (row?.status === "completed") return "done";
    const previous = lessonIds[i - 1];
    if (previous && rows.get(previous)?.status !== "completed") return "locked";
    return row && row.nextExerciseIndex > 0 ? "started" : "open";
  });
}

export function localDate(now: Date): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(now);
}

const dayBefore = (date: string) =>
  new Date(Date.parse(`${date}T00:00:00Z`) - 86_400_000).toISOString().slice(0, 10);

/** Days in a row with study, ending today, or yesterday while today is still open. */
export function streak(studyDays: string[], today: string): number {
  const days = new Set(studyDays);
  let day = days.has(today) ? today : dayBefore(today);
  let count = 0;
  while (days.has(day)) {
    count += 1;
    day = dayBefore(day);
  }
  return count;
}

export const STARS_PER_BADGE = 5;

export function badgeFor(stars: number): string | null {
  return stars > 0 && stars % STARS_PER_BADGE === 0 ? `stars-${stars}` : null;
}
