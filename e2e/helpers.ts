import { expect, type Page } from "@playwright/test";
import Database from "better-sqlite3";
import { loadCurriculum } from "../src/lib/content/load";
import type { Exercise } from "../src/lib/content/schema";

export const PIN = "2580";
const PASSWORD = "e2e-password";

/** Registers through the screens; ends on the new-profile form. */
export async function register(page: Page, email: string) {
  await page.goto("/parent/setup");
  const form = page.locator("form", { has: page.getByRole("button", { name: "Tạo tài khoản" }) });
  await form.getByLabel("Email").fill(email);
  await form.getByLabel("Mật khẩu (ít nhất 8 ký tự)").fill(PASSWORD);
  await form.getByLabel("PIN 4 chữ số để vào khu vực phụ huynh").fill(PIN);
  await form.getByLabel("Nhập lại PIN").fill(PIN);
  await form.getByRole("button", { name: "Tạo tài khoản" }).click();
  await expect(page.getByRole("heading", { name: "Thêm hồ sơ" })).toBeVisible();
}

export async function createChild(page: Page, nickname: string, grade: 1 | 3, minutes = 20) {
  await page.getByLabel("Biệt danh").fill(nickname);
  await page.getByLabel("Lớp").selectOption(String(grade));
  await page.getByLabel("Số phút học mỗi ngày").fill(String(minutes));
  await page.getByRole("button", { name: "Lưu hồ sơ" }).click();
  await expect(page.getByRole("heading", { name: "Hồ sơ", exact: true })).toBeVisible();
}

export async function chooseProfile(page: Page, nickname: string) {
  await page.goto("/profiles");
  await page.getByRole("button", { name: nickname }).click();
  await expect(page.getByRole("heading", { name: `Chào ${nickname}!` })).toBeVisible();
}

export async function openParentArea(page: Page) {
  await page.goto("/parent/unlock");
  await page.getByLabel("PIN phụ huynh").fill(PIN);
  await page.getByRole("button", { name: "Mở khóa" }).click();
  await expect(page.getByRole("navigation", { name: "Khu vực phụ huynh" })).toBeVisible();
}

/** The first lesson of the first math topic, read from content so edits there do not break us. */
export async function firstLesson(grade: 1 | 3) {
  const curriculum = await loadCurriculum(grade);
  const subject = curriculum.subjects.find((s) => s.slug === "math")!;
  return subject.topics[0]!.lessons[0]!;
}

/** The label of the right card. Only for the single-choice questions that open grade 1 math. */
export function rightChoice(exercise: Exercise): string {
  if (exercise.type !== "choice") throw new Error("Expected a choice question");
  const option = exercise.data.options.find((o) => o.id === exercise.answer.optionId)!;
  return option.text ?? option.alt!;
}

/** Direct access to the throwaway database, for states that would take minutes to reach. */
export function sql<T>(run: (db: Database.Database) => T): T {
  const db = new Database(process.env.DATABASE_URL!.replace("file:", ""));
  try {
    return run(db);
  } finally {
    db.close();
  }
}

export const childId = (nickname: string) =>
  sql((db) => {
    const row = db.prepare('SELECT id FROM "Child" WHERE nickname = ?').get(nickname);
    return (row as { id: string }).id;
  });
