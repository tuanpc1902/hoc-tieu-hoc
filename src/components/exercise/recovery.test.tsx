// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { exerciseSchema } from "@/lib/content/schema";
import { fixtures } from "@/lib/exercise/fixtures";
import { grade } from "@/lib/exercise/grade";
import { toPublic } from "@/lib/exercise/public";
import { ExercisePlayer } from "./ExercisePlayer";
import { play } from "./test-utils";

afterEach(() => vi.restoreAllMocks());

const placed = () => screen.queryAllByRole("button", { name: /^Vị trí/ }).map((b) => b.ariaLabel);

describe("recovering from mistakes", () => {
  it("keeps only the leading run of an ordering, so no card changes place", async () => {
    const { press } = play(fixtures.order);
    for (const name of ["is", "The cat", "in the kitchen."]) await press(name);
    await press("Kiểm tra");
    expect(placed()).toEqual([]);

    for (const name of ["The cat", "in the kitchen.", "is"]) await press(name);
    await press("Kiểm tra");
    expect(placed()).toEqual(["Vị trí 1: The cat. Bấm để trả lại"]);
  });

  it("types into the empty blank, not the one that was already right", async () => {
    const { user, press } = play(fixtures.fillBlank);
    const box = (name: string) => screen.getByRole<HTMLInputElement>("textbox", { name });
    await user.type(box("Có tất cả … bút."), "20");
    await user.type(box("Còn lại … bút."), "19");
    await press("Kiểm tra");
    await press("2");
    await press("4");
    expect(box("Có tất cả … bút.").value).toBe("24");
    expect(box("Còn lại … bút.").value).toBe("19");
  });

  it("does not mention an outline when the template shows the answer as text", async () => {
    const { press, feedback } = play(fixtures.match);
    for (let i = 0; i < 3; i++) {
      for (const name of ["XIV", "20", "XX", "14"]) await press(new RegExp(`^${name}(,|$)`));
      await press("Kiểm tra");
    }
    expect(feedback()).toContain("Mình cùng làm");
    expect(feedback()).not.toContain("viền");
  });

  it("says so when the answer could not be sent", async () => {
    render(
      <ExercisePlayer
        exercise={toPublic(fixtures.choice)}
        grade={3}
        autoSpeak={false}
        submit={() => Promise.reject(new Error("server said no"))}
        onDone={() => {}}
      />,
    );
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "5" }));
    await user.click(screen.getByRole("button", { name: "Kiểm tra" }));
    expect(screen.getByRole("status").textContent).toContain("Chưa gửi được");
    cleanup();
  });

  it("waits for the network and sends the same answer again", async () => {
    const sent: unknown[] = [];
    render(
      <ExercisePlayer
        exercise={toPublic(fixtures.choice)}
        grade={3}
        autoSpeak={false}
        submit={async (response, requestId) => {
          sent.push([response, requestId]);
          if (sent.length === 1) throw new TypeError("Failed to fetch");
          return { correct: true, stage: "correct", wrongParts: [] };
        }}
        onDone={() => {}}
      />,
    );
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "5" }));
    await user.click(screen.getByRole("button", { name: "Kiểm tra" }));
    expect(screen.getByRole("status").textContent).toContain("Đang chờ mạng");
    fireEvent(window, new Event("online"));
    expect(await screen.findByText("Đúng rồi!", { exact: false })).toBeDefined();
    expect(sent).toHaveLength(2);
    expect(sent[1]).toEqual(sent[0]);
    cleanup();
  });

  it("offers a way out when a spelling clip cannot play", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(new Error("missing"));
    const spelling = exerciseSchema.parse({
      ...fixtures.choice,
      skill: "spelling",
      prompt: { text: "Nghe và chọn.", lang: "vi", audio: "audio/la.mp3" },
    });
    const { press, button } = play(spelling);
    await press("Nghe đề bài");
    expect(button("Bỏ qua câu này")).toBeDefined();
  });

  it("ignores a drop that is not one of the cards", async () => {
    const { press, button } = play(fixtures.dragDrop);
    await press("b");
    await press("Ô Âm đầu: trống");
    fireEvent.drop(button("Ô Âm đầu: b"), { dataTransfer: { getData: () => "some page text" } });
    expect(button("Ô Âm đầu: b")).toBeDefined();
  });
});

describe("content that must not pass", () => {
  it("counts a repeated card once toward a total", () => {
    expect(grade(fixtures.money, { placements: { pay: ["m5", "m5", "m5"] } }).correct).toBe(false);
  });

  it("rejects a shape the screen cannot draw", () => {
    const stimulus = { kind: "shape", shape: "parallelogram", marks: [], alt: "Hình" };
    expect(exerciseSchema.safeParse({ ...fixtures.choice, stimulus }).success).toBe(false);
  });
});
