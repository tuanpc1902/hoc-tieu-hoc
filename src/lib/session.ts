/**
 * Who is using this device: the signed-in parent's account, and which of their children.
 */
import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "../auth";
import { loadCurriculum } from "./content/load";
import { db } from "./db";
import { secondsLeft } from "./learn/time";
import { childrenOf } from "./parent/children";

const COOKIE = "child";

export async function signedInParent(): Promise<string | null> {
  const id = (await auth())?.user?.id;
  if (!id) return null;
  // The account may have been removed since the session was issued.
  return (await db.parent.findUnique({ where: { id }, select: { id: true } }))?.id ?? null;
}

export async function profiles() {
  const parentId = await signedInParent();
  return parentId ? childrenOf(db, parentId) : [];
}

export async function chooseProfile(childId: string) {
  if (!(await profiles()).some((c) => c.id === childId)) throw new Error("Unknown profile");
  (await cookies()).set(COOKIE, childId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
}

/** The chosen child and their grade's content. Sends anyone without a profile to choose one. */
export async function student() {
  const id = (await cookies()).get(COOKIE)?.value;
  const child = (await profiles()).find((c) => c.id === id);
  if (!child) redirect("/profiles");
  return { child, curriculum: await loadCurriculum(child.grade) };
}

export async function requireTime(child: { id: string; dailyMinutes: number }) {
  if ((await secondsLeft(db, child, new Date())) === 0) redirect("/rest");
}
