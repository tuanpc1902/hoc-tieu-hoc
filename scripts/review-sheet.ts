/** Writes every lesson and its answers as one readable page for the content reviewer. */
import { writeFile } from "node:fs/promises";
import { loadCurriculum } from "../src/lib/content/load";
import type { Exercise } from "../src/lib/content/schema";
import { solve } from "../src/lib/exercise/judge";

type Item = { id: string; text?: string; alt?: string; image?: string };

const name = (item: Item | undefined) => item?.text ?? `[tranh ${item?.image}: ${item?.alt}]`;

function answer(e: Exercise): string {
  const solved = solve(e);
  if (e.type === "choice" && "optionId" in solved) {
    const all = e.data.options.map((o) => (o.id === solved.optionId ? `**${name(o)}**` : name(o)));
    return all.join(" / ");
  }
  if (e.type === "match" && "pairs" in solved) {
    return solved.pairs
      .map(([l, r]) => {
        const find = (list: Item[], id: string) => name(list.find((i) => i.id === id));
        return `${find(e.data.left, l)} → ${find(e.data.right, r)}`;
      })
      .join("; ");
  }
  if (e.type === "order" && "order" in solved) {
    return solved.order.map((id) => name(e.data.items.find((i) => i.id === id))).join(" · ");
  }
  if (e.type === "drag-drop" && "placements" in solved) {
    return e.data.targets
      .map((t) => {
        const cards = solved.placements[t.id] ?? [];
        return `${t.label}: ${cards.map((id) => name(e.data.items.find((i) => i.id === id))).join(" + ")}`;
      })
      .join("; ");
  }
  if (e.type === "fill-blank") {
    return e.data.steps
      .map((s) => s.template.replace("{blank}", `**${e.answer.blanks[s.id]?.join(" | ")}**`))
      .join("; ");
  }
  if (e.type === "self-practice") return `Tự kiểm: ${e.data.checklist.join("; ")}`;
  return "";
}

function material(s: Exercise["stimulus"]): string {
  if (!s) return "";
  if (s.kind === "passage") return ` _(Đọc “${s.title}”: ${s.paragraphs.join(" ")})_`;
  if (s.kind === "table")
    return ` _(Bảng ${[s.headers, ...s.rows].map((r) => r.join(", ")).join(" / ")})_`;
  if (s.kind === "objects") return ` _(Hình vẽ ${s.count} vật: ${s.alt})_`;
  if (s.kind === "clock") return ` _(Đồng hồ ${s.hour}:${String(s.minute).padStart(2, "0")})_`;
  if (s.kind === "image") return ` _(Tranh ${s.src}: ${s.alt})_`;
  if (s.kind === "money") return ` _(Tiền: ${s.notes.join(", ")} đồng)_`;
  if (s.kind === "shape") return ` _(Hình ${s.shape}: ${s.marks.join(", ")} ${s.alt})_`;
  return ` _(Nghe ${s.src}: ${s.transcript})_`;
}

const out = [
  "# Phiếu rà soát nội dung",
  "",
  "Tạo bằng `npm run content:review`. Đáp án đúng in **đậm**. Sửa ở file trong `content/`, không sửa phiếu này.",
  "",
];
for (const grade of [1, 3]) {
  for (const subject of (await loadCurriculum(grade)).subjects) {
    out.push(`## Lớp ${grade} · ${subject.title}`, "");
    for (const topic of subject.topics) {
      for (const lesson of topic.lessons) {
        out.push(`### [ ] ${topic.title}: ${lesson.title}`, "", `Mục tiêu: ${lesson.objective}.`);
        if (lesson.example)
          out.push(`Ví dụ: ${lesson.example.text}${material(lesson.example.stimulus)}`);
        out.push("");
        lesson.exercises.forEach((e, i) => {
          out.push(`${i + 1}. ${e.prompt.text}${material(e.stimulus)}`);
          out.push(`   - ${answer(e)}`);
          if (e.type !== "self-practice") out.push(`   - Gợi ý: ${e.hint}`);
        });
        out.push("");
      }
    }
  }
}
await writeFile("docs/dev/content-review.md", out.join("\n"));
console.log("Wrote docs/dev/content-review.md");
