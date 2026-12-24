/** Reads the published content of one grade. content:validate guarantees its shape. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { gradeSchema, lessonSchema, subjectSchema, topicSchema } from "./schema";
import type { Grade, Lesson } from "./schema";

export type Topic = { id: string; title: string; lessons: Lesson[] };
export type Subject = { slug: string; title: string; topics: Topic[] };
export type Curriculum = { grade: Grade; subjects: Subject[] };

export const SUBJECTS = [
  { slug: "math", title: "Toán", sample: "1 2 3" },
  { slug: "vietnamese", title: "Tiếng Việt", sample: "a ă â" },
  { slug: "english", title: "Tiếng Anh", sample: "Hello" },
] as const;

export async function loadCurriculum(grade: number, root = "content"): Promise<Curriculum> {
  const gradeDir = join(root, `grade-${grade}`);
  const read = async (...path: string[]): Promise<unknown> =>
    JSON.parse(await readFile(join(gradeDir, ...path), "utf8"));

  const subjects: Subject[] = [];
  for (const { slug } of SUBJECTS) {
    let raw: unknown;
    try {
      raw = await read(slug, "subject.json");
    } catch (error) {
      // A subject without content yet is simply not offered.
      if ((error as NodeJS.ErrnoException).code === "ENOENT") continue;
      throw error;
    }
    const subject = subjectSchema.parse(raw);
    const topics = await Promise.all(
      subject.topics.map(async (name) => {
        const topic = topicSchema.parse(await read(slug, name, "topic.json"));
        const lessons = await Promise.all(
          topic.lessons.map(async (l) => lessonSchema.parse(await read(slug, name, `${l}.json`))),
        );
        return { id: topic.id, title: topic.title, lessons };
      }),
    );
    subjects.push({ slug, title: subject.title, topics });
  }
  return { grade: gradeSchema.parse(await read("grade.json")), subjects };
}

/** A lesson with where it sits, or undefined for an unknown id. */
export function findLesson(curriculum: Curriculum, lessonId: string) {
  for (const subject of curriculum.subjects) {
    for (const topic of subject.topics) {
      const lesson = topic.lessons.find((l) => l.id === lessonId);
      if (lesson) return { subject, topic, lesson };
    }
  }
}
