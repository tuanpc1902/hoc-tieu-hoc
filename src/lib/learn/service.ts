/** Saves what a child does. Every rule is enforced here, never trusted from the browser. */
import { Prisma, type PrismaClient } from "../../generated/prisma/client";
import { findLesson, type Curriculum } from "../content/load";
import type { Response } from "../exercise/grade";
import { judge, type Verdict } from "../exercise/judge";
import { badgeFor, lessonStates, localDate } from "./rules";
import { mayAnswer, secondsLeft } from "./time";

export type Deps = { db: PrismaClient; curriculum: Curriculum; now: () => Date };
export type Completion = { newStar: boolean; badge: string | null };
type Target = { lessonId: string; exerciseId: string };

async function open(deps: Deps, childId: string, { lessonId, exerciseId }: Target) {
  const found = findLesson(deps.curriculum, lessonId);
  if (!found) throw new Error("Unknown lesson");
  const index = found.lesson.exercises.findIndex((e) => e.id === exerciseId);
  if (index < 0) throw new Error("Unknown exercise");

  const progress = await deps.db.lessonProgress.findMany({ where: { childId } });
  const ids = found.topic.lessons.map((l) => l.id);
  if (lessonStates(ids, progress)[ids.indexOf(lessonId)] === "locked") {
    throw new Error("Lesson is locked");
  }
  const row = progress.find((p) => p.lessonId === lessonId);
  const child = await deps.db.child.findUniqueOrThrow({ where: { id: childId } });
  if (!(await mayAnswer(deps.db, child, exerciseId, deps.now()))) throw new Error("Time is up");
  return { ...found, child, index, row, exercise: found.lesson.exercises[index]! };
}

/** Moves past the current question, and finishes the lesson after the last one. */
async function advance(
  deps: Deps,
  childId: string,
  state: Awaited<ReturnType<typeof open>>,
): Promise<Completion | undefined> {
  const { lesson, index, row } = state;
  const saved = row?.nextExerciseIndex ?? 0;
  // A bookmark past the end means the lesson got shorter: start again, as the screen does.
  const bookmark = saved < lesson.exercises.length ? saved : 0;
  // Only the question the child is on moves the bookmark.
  if (index !== bookmark) return;
  const finished = index + 1 === lesson.exercises.length;
  const completed = finished || row?.status === "completed";
  const data = {
    status: completed ? "completed" : "in-progress",
    nextExerciseIndex: finished ? 0 : index + 1,
    ...(finished && { completedAt: deps.now() }),
  };
  const key = { childId, lessonId: lesson.id };
  await deps.db.lessonProgress.upsert({
    where: { childId_lessonId: key },
    create: { ...key, ...data },
    update: data,
  });
  if (!finished) return;

  const newStar = await award(deps, { childId, type: "star", key: lesson.id });
  if (!newStar) return { newStar, badge: null };
  const badge = badgeFor(await deps.db.reward.count({ where: { childId, type: "star" } }));
  if (badge) await award(deps, { childId, type: "badge", key: badge });
  return { newStar, badge };
}

async function earnedSince(
  deps: Deps,
  childId: string,
  lessonId: string,
  since: Date,
): Promise<Completion> {
  const rewards = await deps.db.reward.findMany({ where: { childId, earnedAt: { gte: since } } });
  return {
    newStar: rewards.some((r) => r.type === "star" && r.key === lessonId),
    badge: rewards.find((r) => r.type === "badge")?.key ?? null,
  };
}

/** False when the row is already there. */
async function created(create: Promise<unknown>) {
  try {
    await create;
    return true;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return false;
    }
    throw error;
  }
}

/** A resend may overlap the request it repeats. */
const recordOnce = (deps: Deps, data: Prisma.AttemptUncheckedCreateInput) =>
  created(deps.db.attempt.create({ data }));

/** True if this call is the one that earned it, even when two arrive together. */
const award = (deps: Deps, data: { childId: string; type: string; key: string }) =>
  created(deps.db.reward.create({ data }));

async function markStudied(deps: Deps, childId: string) {
  const key = { childId, localDate: localDate(deps.now()) };
  await deps.db.dailyUsage.upsert({
    where: { childId_localDate: key },
    create: key,
    update: {},
  });
}

export async function answerExercise(
  deps: Deps,
  childId: string,
  input: Target & { response: Response; requestId?: string },
): Promise<{ verdict: Verdict; completed?: Completion; timeUp: boolean }> {
  const state = await open(deps, childId, input);
  const where = { childId, exerciseId: input.exerciseId };
  const earlier = await deps.db.attempt.findMany({ where, orderBy: { tryNumber: "asc" } });
  // Sent again after a dropped network: judge it as before and record nothing new.
  const sent = input.requestId ? earlier.findIndex((a) => a.requestId === input.requestId) : -1;
  const before = sent < 0 ? earlier : earlier.slice(0, sent);
  // Wrong tries since the last right one, so revising starts fresh.
  const wrongs = before.length - 1 - before.findLastIndex((a) => a.correct);
  const verdict = judge(state.exercise, input.response, wrongs);

  if (sent < 0) {
    await recordOnce(deps, {
      ...where,
      requestId: input.requestId,
      tryNumber: earlier.length + 1,
      correct: verdict.correct,
      needsReview: verdict.stage === "model" && wrongs === 2,
    });
  }
  await markStudied(deps, childId);
  let completed = verdict.correct ? await advance(deps, childId, state) : undefined;
  // The reply that got lost may have been the one announcing a new star.
  const last = state.index + 1 === state.lesson.exercises.length;
  if (!completed && verdict.correct && last && sent >= 0) {
    completed = await earnedSince(deps, childId, state.lesson.id, earlier[sent]!.createdAt);
  }
  const timeUp = (await secondsLeft(deps.db, state.child, deps.now())) === 0;
  return { verdict, completed, timeUp };
}

/** Only questions that depend on audio may be passed over. */
export async function skipExercise(
  deps: Deps,
  childId: string,
  input: Target,
): Promise<{ completed?: Completion }> {
  const state = await open(deps, childId, input);
  const { exercise } = state;
  if (!exercise.skill && exercise.stimulus?.kind !== "audio") {
    throw new Error("This question cannot be skipped");
  }
  return { completed: await advance(deps, childId, state) };
}
