import { expect, test } from "@playwright/test";
import { localDate } from "../src/lib/learn/rules";
import {
  childId,
  chooseProfile,
  createChild,
  firstLesson,
  openParentArea,
  register,
  rightChoice,
  sql,
} from "./helpers";

test("when the day's time is used up the child rests, until the parent adds more", async ({
  page,
}) => {
  const lesson = await firstLesson(1);
  await register(page, "time@example.invalid");
  await createChild(page, "Tí", 1, 5);
  await page.getByRole("button", { name: "Khóa và thoát" }).click();

  await page.clock.install();
  await chooseProfile(page, "Tí");
  await page.goto(`/lesson/${lesson.id}/play`);
  await expect(page.getByText(`Câu 1 / ${lesson.exercises.length}`)).toBeVisible();

  // Half a minute short of the limit: the next heartbeat uses it up.
  const id = childId("Tí");
  const today = localDate(new Date());
  sql((db) =>
    db
      .prepare('INSERT INTO "DailyUsage" (childId, localDate, activeSeconds) VALUES (?, ?, ?)')
      .run(id, today, 270),
  );
  await page.locator("body").click();
  await page.clock.fastForward(16_000);
  await expect
    .poll(() =>
      sql((db) => db.prepare('SELECT activeSeconds FROM "DailyUsage" WHERE childId = ?').get(id)),
    )
    .toEqual({ activeSeconds: 300 });

  // The question in hand may still be finished.
  const first = rightChoice(lesson.exercises[0]!);
  await page.getByRole("button", { name: first, exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Đúng rồi");
  await page.getByRole("button", { name: "Câu tiếp" }).click();
  await expect(page.getByRole("heading", { name: "Nghỉ thôi!" })).toBeVisible();

  await page.goto("/learn");
  await expect(page).toHaveURL(/\/rest$/);

  await openParentArea(page);
  await page.getByRole("link", { name: "Hồ sơ" }).click();
  await page.getByRole("link", { name: /Tí/ }).click();
  await page.getByRole("button", { name: "Cho thêm 10 phút hôm nay" }).click();
  await expect(page.getByRole("heading", { name: "Tiến độ của Tí" })).toBeVisible();

  await chooseProfile(page, "Tí");
  await page.goto(`/lesson/${lesson.id}/play`);
  await expect(page.getByText(`Câu 2 / ${lesson.exercises.length}`)).toBeVisible();
});
