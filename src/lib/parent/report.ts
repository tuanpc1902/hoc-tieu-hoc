/** What the parent sees. Pure functions over the saved rows. */

type AttemptRow = { exerciseId: string; correct: boolean; needsReview: boolean };

/** Rows in the order they happened. A question stays listed until it is answered right first time. */
export function needsReview(attempts: AttemptRow[]): string[] {
  const flagged = new Set<string>();
  const wrongSinceRight = new Set<string>();
  for (const { exerciseId, correct, needsReview } of attempts) {
    if (needsReview) flagged.add(exerciseId);
    if (!correct) wrongSinceRight.add(exerciseId);
    else if (!wrongSinceRight.delete(exerciseId)) flagged.delete(exerciseId);
  }
  return [...flagged];
}

export function recentDays(today: string, count = 7): string[] {
  const end = Date.parse(`${today}T00:00:00Z`);
  return Array.from({ length: count }, (_, i) =>
    new Date(end - (count - 1 - i) * 86_400_000).toISOString().slice(0, 10),
  );
}

export function studyMinutes(
  usage: { localDate: string; activeSeconds: number }[],
  days: string[],
): number {
  const seconds = usage
    .filter((u) => days.includes(u.localDate))
    .reduce((sum, u) => sum + u.activeSeconds, 0);
  return Math.round(seconds / 60);
}
