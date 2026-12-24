/** Demo profiles used until parents can register (M5). Safe to run again. */
import { db } from "../src/lib/db";

const parent = await db.parent.upsert({
  where: { email: "demo@example.invalid" },
  // "!" is not a valid hash, so nobody can sign in as this account.
  create: { email: "demo@example.invalid", passwordHash: "!", pinHash: "!" },
  update: {},
});

for (const child of [
  { id: "demo-minh", nickname: "Minh", grade: 1, avatar: "math" },
  { id: "demo-an", nickname: "An", grade: 3, avatar: "vietnamese" },
]) {
  await db.child.upsert({
    where: { id: child.id },
    create: { ...child, parentId: parent.id },
    update: {},
  });
}

await db.$disconnect();
console.log("Demo profiles ready: Minh (lớp 1), An (lớp 3).");
