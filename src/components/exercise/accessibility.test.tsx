// @vitest-environment jsdom
import { screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { fixtures, stimulusFixtures } from "@/lib/exercise/fixtures";
import { play } from "./test-utils";

const all = [...Object.values(fixtures), ...stimulusFixtures];

describe("every template and stimulus", () => {
  it.each(all.map((x) => [x.id, x] as const))("has no axe violations: %s", async (_, exercise) => {
    play(exercise);
    const { violations } = await axe.run(document.body, {
      // jsdom has no layout, and the page landmarks belong to the surrounding page.
      rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
    });
    expect(violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });

  it("shows the reading passage next to the question", () => {
    play(stimulusFixtures.find((x) => x.id === "stim-passage")!);
    expect(screen.getByRole("article").textContent).toContain("Lan thấy một chiếc ví");
  });
});
