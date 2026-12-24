// @vitest-environment jsdom
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { exerciseSchema } from "@/lib/content/schema";
import { fixtures } from "@/lib/exercise/fixtures";
import { play } from "./test-utils";

const box = (name: string) => screen.getByRole<HTMLInputElement>("textbox", { name });
const total = "Có tất cả … bút.";
const left = "Còn lại … bút.";

describe("fill-blank exercise", () => {
  it("fills the chosen blank from the keypad and keeps right answers after a mistake", async () => {
    const { user, press, feedback } = play(fixtures.fillBlank);
    await press("2");
    await press("4");
    await user.click(box(left));
    await press("1");
    await press("8");
    await press("Kiểm tra");
    expect(feedback()).toContain("thử lại");
    expect(box(total).value).toBe("24");
    expect(box(left).value).toBe("");

    await user.type(box(left), "19");
    await press("Kiểm tra");
    expect(feedback()).toContain("Đúng rồi");
  });

  it("fills blanks from tiles and lets a filled blank be cleared", async () => {
    const tiles = exerciseSchema.parse({
      id: "t",
      type: "fill-blank",
      prompt: { text: "Điền dấu.", lang: "vi" },
      hint: "h",
      data: { input: "tiles", tiles: ["<", ">"], steps: [{ id: "s", template: "12 {blank} 21" }] },
      answer: { blanks: { s: ["<"] } },
    });
    const { press, button, feedback } = play(tiles);
    await press(">");
    await press("Ô 12 … 21: >. Bấm để xóa");
    expect(button("Ô 12 … 21: trống")).toBeDefined();
    await press("<");
    await press("Kiểm tra");
    expect(feedback()).toContain("Đúng rồi");
  });
});

describe("order exercise", () => {
  it("builds the row by touch and allows a card to be taken back", async () => {
    const { press, feedback } = play(fixtures.order);
    await press("in the kitchen.");
    await press("Vị trí 1: in the kitchen.. Bấm để trả lại");
    await press("The cat");
    await press("is");
    await press("Kiểm tra");
    expect(feedback()).toContain("Con trả lời đủ");
    await press("in the kitchen.");
    await press("Kiểm tra");
    expect(feedback()).toContain("Đúng rồi");
  });
});
