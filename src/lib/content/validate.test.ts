import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { validateContent } from "./validate";

const roots: string[] = [];
afterEach(async () => {
  await Promise.all(roots.splice(0).map((r) => rm(r, { recursive: true, force: true })));
});

const choice = (n: number) => ({
  id: `ex-${n}`,
  type: "choice",
  prompt: { text: "Có mấy quả cam?", lang: "vi" },
  stimulus: { kind: "objects", object: "orange", count: 2, alt: "Các quả cam" },
  hint: "Đếm từng quả nhé.",
  data: {
    options: [
      { id: "a", text: "1" },
      { id: "b", text: "2" },
    ],
  },
  answer: { optionId: "b" },
});

const five = () => [1, 2, 3, 4, 5].map(choice);

async function content(exercises: unknown[] = five(), overrides: Record<string, unknown> = {}) {
  const root = await mkdtemp(join(tmpdir(), "content-"));
  roots.push(root);
  const files: Record<string, unknown> = {
    "grade-1/grade.json": {
      grade: 1,
      autoSpeak: true,
      promptPx: 28,
      maxOptions: 3,
      exercisesPerLesson: 5,
    },
    "grade-1/math/subject.json": { id: "g1-math", title: "Toán", topics: ["numbers"] },
    "grade-1/math/numbers/topic.json": { id: "g1-math-numbers", title: "Số", lessons: ["count"] },
    "grade-1/math/numbers/count.json": {
      id: "g1-count",
      title: "Đếm",
      objective: "Đếm đến 5",
      exercises,
    },
    ...overrides,
  };
  for (const [path, value] of Object.entries(files)) {
    await mkdir(dirname(join(root, path)), { recursive: true });
    await writeFile(join(root, path), typeof value === "string" ? value : JSON.stringify(value));
  }
  return root;
}

const run = async (root: string) => (await validateContent(root, join(root, "media"))).join("\n");

/** Five exercises where the first one is replaced. */
const withFirst = (patch: object) => [{ ...choice(1), ...patch }, ...five().slice(1)];

describe("validateContent", () => {
  it("accepts well-formed content", async () => {
    expect(await run(await content())).toBe("");
  });

  it("reports a graded exercise without a hint, naming the file", async () => {
    const out = await run(await content(withFirst({ hint: undefined })));
    expect(out).toContain("count.json");
    expect(out).toContain("hint");
  });

  it("reports duplicate ids", async () => {
    expect(await run(await content(withFirst({ id: "ex-2" })))).toContain('duplicate id "ex-2"');
  });

  it("reports broken JSON instead of crashing", async () => {
    const root = await content(five(), { "grade-1/math/numbers/count.json": "{" });
    expect(await run(root)).toContain("count.json: invalid JSON");
  });

  it("reports an answer that points at a missing option", async () => {
    const root = await content(withFirst({ answer: { optionId: "z" } }));
    expect(await run(root)).toContain('unknown option "z"');
  });

  it("reports more options than the grade allows", async () => {
    const options = ["a", "b", "c", "d"].map((id) => ({ id, text: id }));
    expect(await run(await content(withFirst({ data: { options } })))).toContain("at most 3");
  });

  it("reports a lesson with the wrong number of exercises", async () => {
    expect(await run(await content(five().slice(1)))).toContain("5 to 5 exercises");
  });

  it("reports a media file that does not exist", async () => {
    const prompt = { text: "Nghe", lang: "vi", audio: "audio/missing.mp3" };
    expect(await run(await content(withFirst({ prompt })))).toContain("audio/missing.mp3");
  });

  it("requires recorded audio for spelling exercises", async () => {
    expect(await run(await content(withFirst({ skill: "spelling" })))).toContain(
      "needs recorded audio",
    );
  });

  it("reports a listed lesson that has no file, and a file that is not listed", async () => {
    const root = await content(five(), {
      "grade-1/math/numbers/topic.json": {
        id: "g1-math-numbers",
        title: "Số",
        lessons: ["gone"],
      },
    });
    const out = await run(root);
    expect(out).toContain("gone.json: file is missing");
    expect(out).toContain("count.json: not listed");
  });

  it("reports drag-drop, match, order and fill-blank answers that reference nothing", async () => {
    const base = { prompt: { text: "Thử", lang: "vi" }, hint: "Gợi ý" };
    const item = [{ id: "x", text: "x" }];
    const exercises = [
      {
        ...base,
        id: "d",
        type: "drag-drop",
        data: { items: item, targets: [{ id: "t", label: "Ô" }] },
        answer: { placements: { t: ["nope-d"] } },
      },
      {
        ...base,
        id: "m",
        type: "match",
        data: { left: item, right: [{ id: "y", text: "y" }] },
        answer: { pairs: [["x", "nope-m"]] },
      },
      {
        ...base,
        id: "o",
        type: "order",
        data: { items: item },
        answer: { orders: [["nope-o"]] },
      },
      {
        ...base,
        id: "f",
        type: "fill-blank",
        data: { input: "keypad", steps: [{ id: "s", template: "{blank}" }] },
        answer: { blanks: { "nope-f": ["1"] } },
      },
      choice(5),
    ];
    const out = await run(await content(exercises));
    for (const id of ["nope-d", "nope-m", "nope-o", "nope-f"]) expect(out).toContain(id);
  });
});
