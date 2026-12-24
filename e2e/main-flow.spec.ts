import { expect, test } from "@playwright/test";
import {
  chooseProfile,
  createChild,
  firstLesson,
  openParentArea,
  register,
  rightChoice,
} from "./helpers";

test("parent registers, child finishes a lesson, parent sees the progress", async ({
  page,
  context,
}) => {
  const lesson = await firstLesson(1);

  await register(page, "main@example.invalid");
  await createChild(page, "Bống", 1);
  await page.getByRole("button", { name: "Khóa và thoát" }).click();

  await chooseProfile(page, "Bống");
  await page.getByRole("link", { name: /Toán/ }).click();
  await page.getByRole("link", { name: new RegExp(lesson.title) }).click();
  await page.getByRole("link", { name: "Bắt đầu" }).click();

  for (const [index, exercise] of lesson.exercises.entries()) {
    await expect(page.getByText(`Câu ${index + 1} / ${lesson.exercises.length}`)).toBeVisible();
    const card = page.getByRole("button", { name: rightChoice(exercise), exact: true });
    if (index === 1) {
      // The network drops as the child answers: the answer is kept and sent again.
      await context.setOffline(true);
      await card.click();
      await expect(page.getByRole("status")).toContainText("Đang chờ mạng");
      await context.setOffline(false);
    } else {
      await card.click();
    }
    await expect(page.getByRole("status")).toContainText("Đúng rồi");
    await page.getByRole("button", { name: "Câu tiếp" }).click();
  }

  await expect(page.getByRole("heading", { name: "Con làm xong bài rồi!" })).toBeVisible();
  await expect(page.getByText("Thêm 1 sao mới")).toBeVisible();

  await openParentArea(page);
  await expect(page.getByRole("heading", { name: "Tiến độ của Bống" })).toBeVisible();
  await expect(page.getByText(new RegExp(`Đã xong 1 / \\d+ bài: ${lesson.title}`))).toBeVisible();
});
