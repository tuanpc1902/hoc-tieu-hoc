// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { fixtures } from "@/lib/exercise/fixtures";
import { play } from "./test-utils";

describe("drag-drop exercise", () => {
  it("places cards by touch and returns only the wrong one", async () => {
    const { press, button, feedback } = play(fixtures.dragDrop);
    await press("d");
    await press("Ô Âm đầu: trống");
    await press("an");
    await press("Ô Vần: trống");
    await press("Kiểm tra");
    expect(feedback()).toContain("thử lại");
    expect(button("Ô Âm đầu: trống")).toBeDefined();
    expect(button("Ô Vần: an")).toBeDefined();

    await press("b");
    await press("Ô Âm đầu: trống");
    await press("Kiểm tra");
    expect(feedback()).toContain("Đúng rồi");
  });

  it("collects several cards in one place when paying a total", async () => {
    const { press, feedback } = play(fixtures.money);
    for (const note of ["10 000 đồng", "5 000 đồng"]) {
      await press(note);
      await press(/^Ô Trả tiền/);
    }
    await press("Kiểm tra");
    expect(feedback()).toContain("Đúng rồi");
  });
});

describe("match exercise", () => {
  it("pairs a left card with a right card, numbering each pair", async () => {
    const { press, button, feedback } = play(fixtures.match);
    await press("XIV");
    await press("14");
    expect(button("XIV, cặp 1")).toBeDefined();
    expect(button("14, cặp 1")).toBeDefined();
    await press("XX");
    await press("20");
    await press("Kiểm tra");
    expect(feedback()).toContain("Đúng rồi");
  });
});

describe("self-practice exercise", () => {
  it("finishes without being marked", async () => {
    const { user, button, press, feedback } = play(fixtures.selfPractice);
    await user.click(button("Con làm xong"));
    expect(feedback()).toContain("Con đã tự luyện xong");
    await press("Câu tiếp");
  });
});
