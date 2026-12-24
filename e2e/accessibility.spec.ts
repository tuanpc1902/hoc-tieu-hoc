import { expect, test, type Locator, type Page } from "@playwright/test";
import { loadCurriculum } from "../src/lib/content/load";
import { audit } from "./audit";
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

/** Moves focus with Tab only, and checks that the focus can be seen. */
async function tabTo(page: Page, target: Locator) {
  await expect(target).toBeVisible();
  for (let i = 0; i < 40; i++) {
    if (await target.evaluate((el) => el === document.activeElement)) {
      const outline = await target.evaluate((el) => getComputedStyle(el).outlineStyle);
      expect(outline, "visible focus").not.toBe("none");
      return;
    }
    await page.keyboard.press("Tab");
  }
  throw new Error(`Tab never reached ${target}`);
}

const keyboardPress = async (page: Page, target: Locator) => {
  await tabTo(page, target);
  await page.keyboard.press("Enter");
};

test("public and parent screens", async ({ page }) => {
  await page.goto("/");
  await audit(page, "home");
  await page.goto("/profiles");
  await audit(page, "profiles, signed out");
  await page.goto("/parent/setup");
  await audit(page, "sign in and register");

  await register(page, "a11y@example.invalid");
  await audit(page, "new profile");
  await createChild(page, "Na", 1);
  await audit(page, "profile list");
  await page.getByRole("link", { name: /Na/ }).click();
  await expect(page.getByRole("heading", { name: "Hồ sơ của Na" })).toBeVisible();
  await page.getByText("Xóa hồ sơ", { exact: true }).click();
  await audit(page, "edit profile");
  await page.goto("/parent");
  await expect(page).toHaveURL(/parent/);
  await openParentArea(page);
  await audit(page, "progress");

  await page.getByRole("button", { name: "Khóa và thoát" }).click();
  await expect(page.getByRole("heading", { name: "Ai học hôm nay?" })).toBeVisible();
  await audit(page, "profiles");
  await page.goto("/parent/unlock");
  await page.getByText("Quên PIN?").click();
  await audit(page, "PIN");
  await page.goto("/rest");
  await audit(page, "rest");
});

test("a lesson can be done with the keyboard alone", async ({ page }) => {
  const lesson = await firstLesson(1);
  await register(page, "keys@example.invalid");
  await createChild(page, "Ki", 1);
  await page.goto("/profiles");

  await keyboardPress(page, page.getByRole("button", { name: "Ki" }));
  await expect(page.getByRole("heading", { name: "Chào Ki!" })).toBeVisible();
  await audit(page, "student home");
  await page.goto("/learn");
  await keyboardPress(page, page.getByRole("link", { name: /Toán/ }));
  await expect(page.getByRole("heading", { name: "Toán" })).toBeVisible();
  await audit(page, "map");
  await page.reload();
  await keyboardPress(page, page.getByRole("link", { name: new RegExp(lesson.title) }));
  await expect(page.getByRole("link", { name: "Bắt đầu" })).toBeVisible();
  await audit(page, "example");
  await page.reload();
  await keyboardPress(page, page.getByRole("link", { name: "Bắt đầu" }));
  await expect(page.getByText(`Câu 1 / ${lesson.exercises.length}`)).toBeVisible();
  await audit(page, "question");
  // The three kinds of feedback after a wrong answer have their own colours.
  const opening = lesson.exercises[0]!;
  if (opening.type === "choice") {
    const wrong = opening.data.options.find((o) => o.id !== opening.answer.optionId)!;
    for (const stage of ["retry", "hint", "model"]) {
      await keyboardPress(
        page,
        page.getByRole("button", { name: wrong.text ?? wrong.alt!, exact: true }),
      );
      await expect(page.locator(".feedback")).toHaveAttribute("data-kind", stage);
      await audit(page, `question, ${stage}`);
    }
  }

  for (const [index, exercise] of lesson.exercises.entries()) {
    await expect(page.getByText(`Câu ${index + 1} / ${lesson.exercises.length}`)).toBeVisible();
    await keyboardPress(
      page,
      page.getByRole("button", { name: rightChoice(exercise), exact: true }),
    );
    await expect(page.getByRole("status")).toContainText("Đúng rồi");
    // "Câu tiếp" takes the focus by itself.
    await expect(page.getByRole("button", { name: "Câu tiếp" })).toBeFocused();
    await page.keyboard.press("Enter");
  }
  await expect(page.getByRole("heading", { name: "Con làm xong bài rồi!" })).toBeVisible();
  await audit(page, "lesson done");
  await page.goto("/rewards");
  await audit(page, "rewards");
});

// Every template, on the real lesson screen, with the first question that uses it in each grade.
for (const grade of [1, 3] as const) {
  test(`every exercise template of grade ${grade}`, async ({ page }) => {
    const curriculum = await loadCurriculum(grade);
    await register(page, `templates-${grade}@example.invalid`);
    await createChild(page, `Lop${grade}`, grade, 120);
    await chooseProfile(page, `Lop${grade}`);
    const id = childId(`Lop${grade}`);

    const seen = new Set<string>();
    for (const subject of curriculum.subjects) {
      for (const topic of subject.topics) {
        for (const [order, lesson] of topic.lessons.entries()) {
          for (const [index, exercise] of lesson.exercises.entries()) {
            if (seen.has(exercise.type)) continue;
            seen.add(exercise.type);
            // Unlock the lesson and put the bookmark on the question.
            sql((db) => {
              const save = db.prepare(
                'INSERT OR REPLACE INTO "LessonProgress" (childId, lessonId, status, nextExerciseIndex) VALUES (?, ?, ?, ?)',
              );
              for (const before of topic.lessons.slice(0, order)) {
                save.run(id, before.id, "completed", 0);
              }
              save.run(id, lesson.id, "in-progress", index);
            });
            await page.goto(`/lesson/${lesson.id}/play`);
            await expect(
              page.getByText(`Câu ${index + 1} / ${lesson.exercises.length}`),
            ).toBeVisible();
            await audit(page, `${exercise.type} (${exercise.id})`);
          }
        }
      }
    }
    expect(seen.size).toBeGreaterThan(1);
  });
}
