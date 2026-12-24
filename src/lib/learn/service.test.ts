import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import Database from "better-sqlite3";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { PrismaClient } from "../../generated/prisma/client";
import { loadCurriculum, type Curriculum } from "../content/load";
import { solve } from "../exercise/judge";
import { answerExercise, skipExercise, type Deps } from "./service";

const dir = mkdtempSync(join(tmpdir(), "learn-"));
let db: PrismaClient;
let curriculum: Curriculum;
let childId: string;
let now = new Date("2026-12-24T03:00:00Z");

beforeAll(async () => {
  const file = join(dir, "test.db");
  const sqlite = new Database(file);
  for (const name of readdirSync("prisma/migrations", { withFileTypes: true })) {
    if (name.isDirectory()) {
      sqlite.exec(readFileSync(`prisma/migrations/${name.name}/migration.sql`, "utf8"));
    }
  }
  sqlite.close();
  db = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url: `file:${file}` }) });
  curriculum = await loadCurriculum(1);
});

afterAll(async () => {
  await db.$disconnect();
  rmSync(dir, { recursive: true, force: true });
});

beforeEach(async () => {
  await db.parent.deleteMany();
  const parent = await db.parent.create({
    data: { email: "t@example.invalid", passwordHash: "!", pinHash: "!" },
  });
  const child = await db.child.create({
    data: { parentId: parent.id, nickname: "Minh", grade: 1, avatar: "math" },
  });
  childId = child.id;
});

const deps = (): Deps => ({ db, curriculum, now: () => now });
const [first, second] = ["g1-math-count-to-5", "g1-math-count-to-10"];
const lesson = (id: string) => curriculum.subjects[0]!.topics[0]!.lessons.find((l) => l.id === id)!;

const answer = (lessonId: string, i: number, right = true) => {
  const exercise = lesson(lessonId).exercises[i]!;
  if (exercise.type !== "choice") throw new Error("sample lessons are choice only");
  const wrong = exercise.data.options.find((o) => o.id !== exercise.answer.optionId)!;
  return answerExercise(deps(), childId, {
    lessonId,
    exerciseId: exercise.id,
    response: right ? solve(exercise) : { optionId: wrong.id },
  });
};

const finish = async (lessonId: string) => {
  let last;
  for (let i = 0; i < 5; i++) last = await answer(lessonId, i);
  return last!;
};

const progress = () => db.lessonProgress.findMany({ where: { childId } });
const stars = () => db.reward.count({ where: { childId, type: "star" } });

describe("answering a lesson", () => {
  it("saves the place after each right answer", async () => {
    await answer(first!, 0);
    await answer(first!, 1);
    expect(await progress()).toMatchObject([
      { lessonId: first, status: "in-progress", nextExerciseIndex: 2 },
    ]);
  });

  it("remembers earlier wrong tries, then flags the question for review", async () => {
    expect((await answer(first!, 0, false)).verdict.stage).toBe("retry");
    expect((await answer(first!, 0, false)).verdict.stage).toBe("hint");
    expect((await answer(first!, 0, false)).verdict.stage).toBe("model");
    expect(await db.attempt.count({ where: { childId, needsReview: true } })).toBe(1);
    expect(await progress()).toEqual([]);
  });

  it("gives one star for completing, and none again for revising", async () => {
    expect((await finish(first!)).completed).toEqual({ newStar: true, badge: null });
    expect((await finish(first!)).completed).toEqual({ newStar: false, badge: null });
    expect(await stars()).toBe(1);
    expect(await progress()).toMatchObject([{ status: "completed", nextExerciseIndex: 0 }]);
  });

  it("records the study day in Vietnam time", async () => {
    now = new Date("2026-12-24T18:00:00Z");
    await answer(first!, 0);
    expect(await db.dailyUsage.findMany()).toMatchObject([{ localDate: "2026-12-25" }]);
    now = new Date("2026-12-24T03:00:00Z");
  });

  it("refuses a locked lesson", async () => {
    await expect(answer(second!, 0)).rejects.toThrow("locked");
    await finish(first!);
    await expect(answer(second!, 0)).resolves.toMatchObject({ verdict: { correct: true } });
  });

  it("refuses to jump ahead inside a lesson", async () => {
    await answer(first!, 3);
    expect(await progress()).toEqual([]);
  });

  it("does not let a question without audio be skipped", async () => {
    const exerciseId = lesson(first!).exercises[0]!.id;
    await expect(skipExercise(deps(), childId, { lessonId: first!, exerciseId })).rejects.toThrow(
      "cannot be skipped",
    );
  });

  it("finishes a lesson whose bookmark is past the end after content got shorter", async () => {
    await db.lessonProgress.create({
      data: { childId, lessonId: first!, status: "in-progress", nextExerciseIndex: 9 },
    });
    expect((await finish(first!)).completed).toEqual({ newStar: true, badge: null });
  });

  it("survives two finishes arriving together", async () => {
    for (let i = 0; i < 4; i++) await answer(first!, i);
    const both = await Promise.all([answer(first!, 4), answer(first!, 4)]);
    expect(both.every((r) => r.verdict.correct)).toBe(true);
    expect(await stars()).toBe(1);
  });
});
