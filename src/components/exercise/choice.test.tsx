// @vitest-environment jsdom
import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { fixtures } from "@/lib/exercise/fixtures";
import { play } from "./test-utils";

describe("choice exercise", () => {
  it("walks through retry, hint, worked answer, then success", async () => {
    const { press, button, feedback, onDone } = play(fixtures.choice);

    await press("4");
    await press("Kiểm tra");
    expect(feedback()).toContain("Con thử lại nhé");

    await press("6");
    await press("Kiểm tra");
    expect(feedback()).toContain("Chạm vào từng quả");

    await press("4");
    await press("Kiểm tra");
    expect(feedback()).toContain("Mình cùng làm");
    expect(button("5").dataset.state).toBe("model");

    await press("5");
    await press("Kiểm tra");
    expect(feedback()).toContain("Đúng rồi");
    await press("Câu tiếp");
    expect(onDone).toHaveBeenCalledWith({ tries: 4, needsReview: true });
  });

  it("marks on touch in grade 1, without a check button", async () => {
    const { press, feedback } = play(fixtures.choice, 1);
    await press("5");
    expect(feedback()).toContain("Đúng rồi");
    expect(screen.queryByRole("button", { name: "Kiểm tra" })).toBeNull();
  });

  it("works with the keyboard alone", async () => {
    const { user, button, feedback } = play(fixtures.choice);
    button("5").focus();
    await user.keyboard("{Enter}");
    button("Kiểm tra").focus();
    await user.keyboard(" ");
    expect(feedback()).toContain("Đúng rồi");
  });

  it("asks for an answer before checking", async () => {
    const { press, feedback } = play(fixtures.choice);
    await press("Kiểm tra");
    expect(feedback()).toContain("Con trả lời");
  });

  it("keeps the next button when the clip fails after a right answer", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(new Error("no audio"));
    const { press, feedback, button } = play(fixtures.listen);
    await press("3");
    await press("Kiểm tra");
    await press("Nghe");
    expect(feedback()).toContain("Đúng rồi");
    expect(button("Câu tiếp")).toBeDefined();
  });

  it("lets the child skip, without showing the answer, when audio fails", async () => {
    // jsdom cannot play media: stand in for a browser that fails to load the clip.
    vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(new Error("no audio"));
    const { press, onDone, feedback } = play(fixtures.listen);
    await press("Nghe");
    expect(feedback()).toContain("Chưa phát được âm thanh");
    expect(screen.queryByText("three")).toBeNull();
    await press("Bỏ qua câu này");
    expect(onDone).toHaveBeenCalledWith({ tries: 0, needsReview: false, skipped: true });
  });
});
