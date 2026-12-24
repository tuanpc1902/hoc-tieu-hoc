/**
 * Which child is using this device. Until parents can sign in (M5) every profile belongs to the
 * one demo parent created by `npm run db:seed`.
 */
import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { loadCurriculum } from "./content/load";
import { db } from "./db";

export const DEMO_PARENT_EMAIL = "demo@example.invalid";
const COOKIE = "child";

export const profiles = () =>
  db.child.findMany({
    where: { parent: { email: DEMO_PARENT_EMAIL } },
    orderBy: { grade: "asc" },
  });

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
