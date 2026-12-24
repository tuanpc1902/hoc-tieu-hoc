"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import type { Response } from "@/lib/exercise/grade";
import { answerExercise, skipExercise } from "@/lib/learn/service";
import { chooseProfile, student } from "@/lib/session";

const id = z.string().min(1).max(100);
const target = z.object({ lessonId: id, exerciseId: id });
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

async function deps() {
  const { child, curriculum } = await student();
  return { childId: child.id, deps: { db, curriculum, now: () => new Date() } };
}

export async function submitAnswer(input: unknown) {
  const parsed = target.extend({ response }).parse(input);
  const { childId, deps: d } = await deps();
  return answerExercise(d, childId, parsed);
}

export async function skipQuestion(input: unknown) {
  const parsed = target.parse(input);
  const { childId, deps: d } = await deps();
  return skipExercise(d, childId, parsed);
}
