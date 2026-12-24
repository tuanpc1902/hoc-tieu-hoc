"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import type { Response } from "@/lib/exercise/grade";
import { answerExercise, skipExercise } from "@/lib/learn/service";
import { secondsLeft, tick } from "@/lib/learn/time";
import { chooseProfile, student } from "@/lib/session";

const id = z.string().min(1).max(100);
const target = z.object({ childId: id, lessonId: id, exerciseId: id });
const response: z.ZodType<Response> = z.union([
  z.strictObject({ optionId: id }),
  z.strictObject({ placements: z.record(id, z.array(id).max(20)) }),
  z.strictObject({ pairs: z.array(z.tuple([id, id])).max(10) }),
  z.strictObject({ blanks: z.record(id, z.string().max(100)) }),
  z.strictObject({ order: z.array(id).max(30) }),
  z.strictObject({ done: z.literal(true) }),
]);

export async function selectProfile(form: FormData) {
  await chooseProfile(id.parse(form.get("childId")));
  redirect("/learn");
}

async function deps(expected: string) {
  const { child, curriculum } = await student();
  // Another tab may have switched profiles since this screen was opened.
  if (child.id !== expected) throw new Error("Profile changed");
  return { child, childId: child.id, deps: { db, curriculum, now: () => new Date() } };
}

export async function submitAnswer(input: unknown) {
  const parsed = target.extend({ response, requestId: id.optional() }).parse(input);
  const { childId, deps: d } = await deps(parsed.childId);
  return answerExercise(d, childId, parsed);
}

export async function skipQuestion(input: unknown) {
  const parsed = target.parse(input);
  const { childId, deps: d } = await deps(parsed.childId);
  return skipExercise(d, childId, parsed);
}

/** Sent while a lesson screen is visible and in use. */
export async function heartbeat(childId: unknown) {
  const { child } = await deps(id.parse(childId));
  await tick(db, child.id, new Date());
  return { timeUp: (await secondsLeft(db, child, new Date())) === 0 };
}
