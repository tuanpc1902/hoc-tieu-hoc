import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative, resolve, sep } from "node:path";
import { z } from "zod";
import { checkExercise, mediaPaths } from "./check-exercise";
import { gradeSchema, lessonSchema, subjectSchema, topicSchema, type Grade } from "./schema";

/** Returns one readable message per problem. An empty list means the content is publishable. */
export async function validateContent(contentDir: string, mediaDir: string): Promise<string[]> {
  const errors: string[] = [];
  const seen = new Set<string>();
  const report = (file: string, message: string) =>
    errors.push(`${relative(contentDir, file)}: ${message}`);

  const claim = (file: string, id: string) => {
    if (seen.has(id)) report(file, `duplicate id "${id}"`);
    seen.add(id);
  };

  async function load<T>(file: string, schema: z.ZodType<T>): Promise<T | undefined> {
    let raw: string;
    try {
      raw = await readFile(file, "utf8");
    } catch {
      report(file, "file is missing");
      return;
    }
    let json: unknown;
    try {
      json = JSON.parse(raw);
    } catch {
      report(file, "invalid JSON");
      return;
    }
    const result = schema.safeParse(json);
    if (result.success) return result.data;
    for (const issue of result.error.issues) {
      report(file, `${issue.path.join(".")}: ${issue.message}`);
    }
  }

  const directories = async (dir: string) =>
    (await readdir(dir, { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name);

  async function reportUnlisted(dir: string, found: string[], listed: string[]) {
    for (const name of found) {
      if (!listed.includes(name)) report(join(dir, name), "not listed by its parent");
    }
  }

  async function checkMedia(file: string, path: string) {
    const target = resolve(mediaDir, path);
    if (!target.startsWith(resolve(mediaDir) + sep)) {
      report(file, `media path leaves the media folder: ${path}`);
      return;
    }
    const found = await stat(target).then(
      (s) => s.isFile(),
      () => false,
    );
    if (!found) report(file, `media file not found: ${path}`);
  }

  async function checkLesson(file: string, grade: Grade) {
    const lesson = await load(file, lessonSchema);
    if (!lesson) return;
    claim(file, lesson.id);
    const picture = lesson.example?.stimulus;
    if (picture?.kind === "image" || picture?.kind === "audio") await checkMedia(file, picture.src);
    const count = lesson.exercises.length;
    if (count < 5 || count > grade.exercisesPerLesson) {
      report(file, `needs 5 to ${grade.exercisesPerLesson} exercises, got ${count}`);
    }
    for (const exercise of lesson.exercises) {
      claim(file, exercise.id);
      for (const message of checkExercise(exercise, grade)) {
        report(file, `${exercise.id}: ${message}`);
      }
      for (const path of mediaPaths(exercise)) await checkMedia(file, path);
    }
  }

  for (const gradeName of await directories(contentDir)) {
    const gradeDir = join(contentDir, gradeName);
    const subjects = await directories(gradeDir);
    // A grade folder with nothing in it yet is allowed.
    if ((await readdir(gradeDir)).every((name) => name === ".gitkeep")) continue;
    const gradeFile = join(gradeDir, "grade.json");
    const grade = await load(gradeFile, gradeSchema);
    if (!grade) continue;
    if (gradeName !== `grade-${grade.grade}`) report(gradeFile, "grade does not match folder name");

    for (const subjectName of subjects) {
      const subjectDir = join(gradeDir, subjectName);
      const subject = await load(join(subjectDir, "subject.json"), subjectSchema);
      if (!subject) continue;
      claim(join(subjectDir, "subject.json"), subject.id);
      await reportUnlisted(subjectDir, await directories(subjectDir), subject.topics);

      for (const topicName of subject.topics) {
        const topicDir = join(subjectDir, topicName);
        const topic = await load(join(topicDir, "topic.json"), topicSchema);
        if (!topic) continue;
        claim(join(topicDir, "topic.json"), topic.id);
        const files = (await readdir(topicDir)).filter(
          (f) => f.endsWith(".json") && f !== "topic.json",
        );
        await reportUnlisted(
          topicDir,
          files,
          topic.lessons.map((l) => `${l}.json`),
        );
        for (const lesson of topic.lessons) {
          await checkLesson(join(topicDir, `${lesson}.json`), grade);
        }
      }
    }
  }
  return errors;
}
