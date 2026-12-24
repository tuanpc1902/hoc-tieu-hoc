"use server";

import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { z } from "zod";
import { signIn, signOut } from "@/auth";
import { db } from "@/lib/db";
import { grantMinutes } from "@/lib/learn/time";
import { checkSecret, register, setPin } from "@/lib/parent/accounts";
import { lock, requireParent, unlock } from "@/lib/parent/access";
import {
  createChild,
  deleteChild,
  ownedChild,
  profileSchema,
  updateChild,
} from "@/lib/parent/children";
import { signedInParent } from "@/lib/session";

const email = z.string().trim().max(200).pipe(z.email("Email chưa đúng."));
const password = z.string().min(8, "Mật khẩu cần ít nhất 8 ký tự.").max(200);
const pin = z.string().regex(/^\d{4}$/, "PIN gồm đúng 4 chữ số.");
const id = z.string().min(1).max(100);

const fields = (form: FormData) => Object.fromEntries(form);
const firstError = (error: z.ZodError) => error.issues[0]!.message;
const LOCKED = "Sai quá 5 lần. Đợi 1 phút rồi thử lại.";

export async function registerAction(_: string, form: FormData): Promise<string> {
  const parsed = z
    .object({ email, password, pin, pinAgain: z.string() })
    .refine((v) => v.pin === v.pinAgain, "Hai lần nhập PIN không khớp.")
    .safeParse(fields(form));
  if (!parsed.success) return firstError(parsed.error);
  const parentId = await register(db, parsed.data);
  if (!parentId) return "Email này đã có tài khoản. Hãy đăng nhập.";
  await signIn("credentials", { ...parsed.data, redirect: false });
  await unlock(parentId);
  redirect("/parent/children/new");
}

export async function loginAction(_: string, form: FormData): Promise<string> {
  try {
    await signIn("credentials", {
      email: String(form.get("email")),
      password: String(form.get("password")),
      redirect: false,
    });
  } catch (error) {
    if (!(error instanceof AuthError)) throw error;
    return (error as { code?: string }).code === "locked"
      ? LOCKED
      : "Email hoặc mật khẩu chưa đúng.";
  }
  redirect("/parent/unlock");
}

export async function unlockAction(_: string, form: FormData): Promise<string> {
  const parentId = await signedInParent();
  if (!parentId) redirect("/parent/setup");
  const result = await checkSecret(db, parentId, "pin", String(form.get("pin")), new Date());
  if (result !== "ok") return result === "locked" ? LOCKED : "PIN chưa đúng.";
  await unlock(parentId);
  redirect("/parent");
}

export async function resetPinAction(_: string, form: FormData): Promise<string> {
  const parentId = await signedInParent();
  if (!parentId) redirect("/parent/setup");
  const parsed = z.object({ password: z.string().max(200), pin }).safeParse(fields(form));
  if (!parsed.success) return firstError(parsed.error);
  const result = await checkSecret(db, parentId, "password", parsed.data.password, new Date());
  if (result !== "ok") return result === "locked" ? LOCKED : "Mật khẩu chưa đúng.";
  await setPin(db, parentId, parsed.data.pin);
  await unlock(parentId);
  redirect("/parent");
}

export async function lockAction() {
  await lock();
  redirect("/profiles");
}

/** Sent while the parent is using the area, to restart the five minutes. */
export async function keepUnlocked() {
  await unlock(await requireParent());
}

export async function logoutAction() {
  await lock();
  await signOut({ redirect: false });
  redirect("/profiles");
}

export async function saveChild(_: string, form: FormData): Promise<string> {
  const parentId = await requireParent();
  const childId = id.parse(form.get("childId"));
  const parsed = profileSchema.safeParse(fields(form));
  if (!parsed.success) return "Kiểm tra lại biệt danh (1–20 ký tự) và số phút (5–120).";
  if (childId === "new") await createChild(db, parentId, parsed.data);
  else await updateChild(db, parentId, childId, parsed.data);
  redirect("/parent/children");
}

export async function removeChild(_: string, form: FormData): Promise<string> {
  const parentId = await requireParent();
  if (form.get("confirm") !== "yes") return "Đánh dấu ô xác nhận trước khi xóa.";
  await deleteChild(db, parentId, id.parse(form.get("childId")));
  redirect("/parent/children");
}

export async function grantTime(form: FormData) {
  const parentId = await requireParent();
  const child = await ownedChild(db, parentId, id.parse(form.get("childId")));
  if (!child) throw new Error("Unknown profile");
  await grantMinutes(db, child.id, 10, new Date());
  redirect(`/parent?child=${child.id}`);
}
