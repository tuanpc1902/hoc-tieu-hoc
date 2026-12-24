/** Child profiles. Every function takes the parent, so one family cannot reach another. */
import { z } from "zod";
import type { PrismaClient } from "../../generated/prisma/client";

export const AVATARS = [
  { id: "math", label: "Xanh dương" },
  { id: "vietnamese", label: "Đỏ" },
  { id: "english", label: "Xanh lá" },
] as const;

export const profileSchema = z.object({
  nickname: z.string().trim().min(1).max(20),
  grade: z.coerce.number().pipe(z.union([z.literal(1), z.literal(3)])),
  avatar: z.enum(["math", "vietnamese", "english"]),
  dailyMinutes: z.coerce.number().int().min(5).max(120),
});

type Profile = { nickname: string; grade: number; avatar: string; dailyMinutes: number };

export const childrenOf = (db: PrismaClient, parentId: string) =>
  db.child.findMany({ where: { parentId }, orderBy: [{ grade: "asc" }, { createdAt: "asc" }] });

export const ownedChild = (db: PrismaClient, parentId: string, id: string) =>
  db.child.findFirst({ where: { id, parentId } });

export const createChild = (db: PrismaClient, parentId: string, profile: Profile) =>
  db.child.create({ data: { ...profile, parentId } });

export async function updateChild(db: PrismaClient, parentId: string, id: string, data: Profile) {
  const { count } = await db.child.updateMany({ where: { id, parentId }, data });
  if (!count) throw new Error("Unknown profile");
}

export async function deleteChild(db: PrismaClient, parentId: string, id: string) {
  const { count } = await db.child.deleteMany({ where: { id, parentId } });
  if (!count) throw new Error("Unknown profile");
}
