/** The parent area is open only for a signed-in parent who has just typed the PIN. */
import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { signedInParent } from "../session";
import { issueUnlock, readUnlock, UNLOCK_MS } from "./unlock";

export const UNLOCK_COOKIE = "parent-unlock";

function secret() {
  const key = process.env.AUTH_SECRET;
  if (!key) throw new Error("AUTH_SECRET is not set. See .env.example");
  return key;
}

export async function unlock(parentId: string) {
  (await cookies()).set(UNLOCK_COOKIE, issueUnlock(parentId, Date.now(), secret()), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: UNLOCK_MS / 1000,
  });
}

export async function lock() {
  (await cookies()).delete(UNLOCK_COOKIE);
}

/** Every parent page and action starts here. */
export async function requireParent(): Promise<string> {
  const parentId = await signedInParent();
  if (!parentId) redirect("/parent/setup");
  const token = (await cookies()).get(UNLOCK_COOKIE)?.value;
  if (!readUnlock(token, parentId, Date.now(), secret())) redirect("/parent/unlock");
  return parentId;
}
