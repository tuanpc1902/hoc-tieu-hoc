/** The daily study limit. Time is counted by the server's clock only. */
import type { PrismaClient } from "../../generated/prisma/client";
import { localDate } from "./rules";

export const TICK_SECONDS = 30;
/** A little under the tick, so an on-time heartbeat is never thrown away. */
const MIN_GAP_MS = 25_000;

type Limited = { id: string; dailyMinutes: number };

const today = (childId: string, now: Date) => ({ childId, localDate: localDate(now) });

const usageRow = (db: PrismaClient, childId: string, now: Date) => {
  const key = today(childId, now);
  return db.dailyUsage.upsert({ where: { childId_localDate: key }, create: key, update: {} });
};

export async function secondsLeft(db: PrismaClient, child: Limited, now: Date): Promise<number> {
  const row = await db.dailyUsage.findUnique({
    where: { childId_localDate: today(child.id, now) },
  });
  const allowed = (child.dailyMinutes + (row?.extraMinutes ?? 0)) * 60;
  return Math.max(0, allowed - (row?.activeSeconds ?? 0));
}

export async function tick(db: PrismaClient, childId: string, now: Date) {
  await usageRow(db, childId, now);
  const before = new Date(now.getTime() - MIN_GAP_MS);
  await db.dailyUsage.updateMany({
    where: { ...today(childId, now), OR: [{ lastTickAt: null }, { lastTickAt: { lte: before } }] },
    data: { activeSeconds: { increment: TICK_SECONDS }, lastTickAt: now },
  });
}

/** True while there is time, and afterwards for the one question the child was on. */
export async function mayAnswer(
  db: PrismaClient,
  child: Limited,
  exerciseId: string,
  now: Date,
): Promise<boolean> {
  if ((await secondsLeft(db, child, now)) > 0) return true;
  await usageRow(db, child.id, now);
  await db.dailyUsage.updateMany({
    where: { ...today(child.id, now), graceExerciseId: null },
    data: { graceExerciseId: exerciseId },
  });
  const row = await db.dailyUsage.findUnique({
    where: { childId_localDate: today(child.id, now) },
  });
  return row?.graceExerciseId === exerciseId;
}

export async function grantMinutes(db: PrismaClient, childId: string, minutes: number, now: Date) {
  await usageRow(db, childId, now);
  await db.dailyUsage.update({
    where: { childId_localDate: today(childId, now) },
    data: { extraMinutes: { increment: minutes }, graceExerciseId: null },
  });
}
