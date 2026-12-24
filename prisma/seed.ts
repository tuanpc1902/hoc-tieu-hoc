/** A demo parent with two children and a little progress. For local development only. */
import { loadCurriculum } from "../src/lib/content/load";
import { db } from "../src/lib/db";
import { localDate } from "../src/lib/learn/rules";
import { hashSecret } from "../src/lib/parent/secret";

// The password below is public, so this account must never exist on a real server.
const url = process.env.DATABASE_URL ?? "file:./dev.db";
if (process.env.NODE_ENV === "production" || !url.startsWith("file:")) {
  throw new Error("Demo data is only for a local database file");
}

const account = {
  passwordHash: await hashSecret("demo-password"),
  pinHash: await hashSecret("2580"),
};
const parent = await db.parent.upsert({
  where: { email: "demo@example.invalid" },
  create: { email: "demo@example.invalid", ...account },
  update: account,
});

for (const child of [
  { id: "demo-minh", nickname: "Minh", grade: 1, avatar: "math" },
  { id: "demo-an", nickname: "An", grade: 3, avatar: "vietnamese" },
]) {
  const found = await db.child.findUnique({ where: { id: child.id } });
  if (found) continue;
  await db.child.create({ data: { ...child, parentId: parent.id } });

  // One finished lesson, with one question worth another look.
  const lesson = (await loadCurriculum(child.grade)).subjects[0]!.topics[0]!.lessons[0]!;
  const childId = child.id;
  await db.lessonProgress.create({
    data: { childId, lessonId: lesson.id, status: "completed", completedAt: new Date() },
  });
  await db.reward.create({ data: { childId, type: "star", key: lesson.id } });
  await db.attempt.create({
    data: {
      childId,
      exerciseId: lesson.exercises[0]!.id,
      tryNumber: 3,
      correct: false,
      needsReview: true,
    },
  });
  await db.dailyUsage.create({
    data: { childId, localDate: localDate(new Date()), activeSeconds: 240 },
  });
}

await db.$disconnect();
console.log("Demo: demo@example.invalid / demo-password, PIN 2580 (Minh lớp 1, An lớp 3).");
